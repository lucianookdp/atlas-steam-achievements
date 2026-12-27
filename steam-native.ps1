param(
  [ValidateSet('probe', 'unlock')][string]$Mode,
  [string]$DllPath,
  [uint32]$AppId
)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
try {
  $inputData = [Console]::In.ReadToEnd() | ConvertFrom-Json
  if (-not [IO.File]::Exists($DllPath)) { throw 'Biblioteca Steamworks não encontrada.' }
  Add-Type -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using Microsoft.Win32;

public static class SteamNative {
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern IntPtr LoadLibraryEx(string path, IntPtr reserved, uint flags);
    [DllImport("kernel32.dll", CharSet = CharSet.Ansi, SetLastError = true)]
    private static extern IntPtr GetProcAddress(IntPtr module, string name);
    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool FreeLibrary(IntPtr module);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool InitFn();
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int InitFlatFn([In, Out] byte[] message);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void VoidFn();
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate IntPtr InterfaceFn();
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate uint AppIdFn(IntPtr self);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate ulong SteamIdFn(IntPtr self);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate int HandleFn();
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate IntPtr ClientStatsFn(IntPtr client, int user, int pipe, byte[] version);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate uint CountFn(IntPtr self);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate IntPtr NameFn(IntPtr self, uint index);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool GetFn(IntPtr self, byte[] name, out byte achieved);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool SetFn(IntPtr self, byte[] name);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool StoreFn(IntPtr self);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool RequestFn(IntPtr self);

    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    private delegate void PipeFn(int pipe);
    [UnmanagedFunctionPointer(CallingConvention.Cdecl)]
    [return: MarshalAs(UnmanagedType.I1)]
    private delegate bool NextCallbackFn(int pipe, out CallbackMessage message);
    [StructLayout(LayoutKind.Sequential)]
    private struct CallbackMessage { public int user; public int id; public IntPtr data; public int size; }

    // Last look before connecting: starting this script takes long enough for a game to be opened.
    // 431960 is Wallpaper Engine; keep it in step with NOT_GAMES in steam-client.js.
    public static void AssertNoGameRunning() {
        using (RegistryKey steam = Registry.CurrentUser.OpenSubKey(@"Software\Valve\Steam")) {
            object current = steam == null ? null : steam.GetValue("RunningAppID");
            if (!(current is int)) throw new Exception("Não foi possível saber se há jogo aberto. Nada foi enviado.");
            bool open = (int)current != 0 && (int)current != 431960;
            using (RegistryKey apps = steam.OpenSubKey("Apps")) {
                if (apps != null) foreach (string id in apps.GetSubKeyNames()) {
                    if (id == "431960") continue;
                    using (RegistryKey app = apps.OpenSubKey(id)) {
                        object running = app == null ? null : app.GetValue("Running");
                        if (running is int && (int)running != 0) open = true;
                    }
                }
            }
            if (open) throw new Exception("Há um jogo da Steam aberto. Nada foi enviado.");
        }
    }
    private static T Export<T>(IntPtr module, string name) where T : class {
        IntPtr ptr = GetProcAddress(module, name);
        if (ptr == IntPtr.Zero) throw new Exception("Steamworks não oferece " + name + ".");
        return (T)(object)Marshal.GetDelegateForFunctionPointer(ptr, typeof(T));
    }
    private static string Utf8(IntPtr ptr) {
        if (ptr == IntPtr.Zero) return "";
        int len = 0;
        while (len < 1024 && Marshal.ReadByte(ptr, len) != 0) len++;
        byte[] bytes = new byte[len]; Marshal.Copy(ptr, bytes, 0, len);
        return Encoding.UTF8.GetString(bytes);
    }
    public static Result Run(string dll, string mode, string[] ids, uint expectedAppId, string expectedSteamId) {
        IntPtr module = LoadLibraryEx(dll, IntPtr.Zero, 0x8);
        if (module == IntPtr.Zero) throw new Exception("Não foi possível carregar a biblioteca Steamworks do jogo (erro " + Marshal.GetLastWin32Error() + ").");
        bool initialized = false;
        try {
            VoidFn shutdown = Export<VoidFn>(module, "SteamAPI_Shutdown");
            VoidFn callbacks = Export<VoidFn>(module, "SteamAPI_RunCallbacks");
            IntPtr accessor = IntPtr.Zero;
            foreach (string version in new string[] { "v013", "v012", "v011", "v010", "v009", "v008" }) {
                accessor = GetProcAddress(module, "SteamAPI_SteamUserStats_" + version);
                if (accessor != IntPtr.Zero) break;
            }
            if (accessor == IntPtr.Zero) accessor = GetProcAddress(module, "SteamUserStats");
            InterfaceFn statsInterface = accessor == IntPtr.Zero ? null : (InterfaceFn)Marshal.GetDelegateForFunctionPointer(accessor, typeof(InterfaceFn));
            CountFn count = Export<CountFn>(module, "SteamAPI_ISteamUserStats_GetNumAchievements");
            NameFn name = Export<NameFn>(module, "SteamAPI_ISteamUserStats_GetAchievementName");
            GetFn get = Export<GetFn>(module, "SteamAPI_ISteamUserStats_GetAchievement");
            SetFn set = Export<SetFn>(module, "SteamAPI_ISteamUserStats_SetAchievement");
            StoreFn store = Export<StoreFn>(module, "SteamAPI_ISteamUserStats_StoreStats");
            if (mode == "unlock") AssertNoGameRunning();
            // Steamworks 1.59 replaced SteamAPI_Init with SteamAPI_InitFlat, which returns 0 on success.
            if (GetProcAddress(module, "SteamAPI_InitFlat") != IntPtr.Zero) {
                byte[] message = new byte[1024];
                if (Export<InitFlatFn>(module, "SteamAPI_InitFlat")(message) != 0)
                    throw new Exception("SteamAPI_Init falhou: " + Encoding.UTF8.GetString(message).Split('\0')[0]);
            } else {
                string initName = GetProcAddress(module, "SteamAPI_Init") != IntPtr.Zero ? "SteamAPI_Init" : "SteamAPI_InitSafe";
                if (!Export<InitFn>(module, initName)()) throw new Exception("SteamAPI_Init falhou. Abra a Steam, confirme que possui o jogo e tente novamente.");
            }
            initialized = true;
            // Newer libraries let the caller read each callback, which is how Steam reports that it stored the achievement.
            Action pump = () => callbacks();
            int storeResult = 0;
            if (GetProcAddress(module, "SteamAPI_ManualDispatch_GetNextCallback") != IntPtr.Zero) {
                Export<VoidFn>(module, "SteamAPI_ManualDispatch_Init")();
                int pipe = Export<HandleFn>(module, "SteamAPI_GetHSteamPipe")();
                PipeFn runFrame = Export<PipeFn>(module, "SteamAPI_ManualDispatch_RunFrame");
                NextCallbackFn next = Export<NextCallbackFn>(module, "SteamAPI_ManualDispatch_GetNextCallback");
                PipeFn free = Export<PipeFn>(module, "SteamAPI_ManualDispatch_FreeLastCallback");
                pump = () => {
                    CallbackMessage message;
                    runFrame(pipe);
                    while (next(pipe, out message)) {
                        // UserStatsStored_t: 64-bit game id, whose low 24 bits are the App ID, then the result (1 is success).
                        if (message.id == 1102 && message.size >= 12 && (Marshal.ReadInt64(message.data) & 0xFFFFFF) == expectedAppId) storeResult = Marshal.ReadInt32(message.data, 8);
                        free(pipe);
                    }
                };
            }
            IntPtr utilsAccessor = IntPtr.Zero;
            foreach (string version in new string[] { "v010", "v009", "v008", "v007" }) {
                utilsAccessor = GetProcAddress(module, "SteamAPI_SteamUtils_" + version);
                if (utilsAccessor != IntPtr.Zero) break;
            }
            if (utilsAccessor == IntPtr.Zero) utilsAccessor = GetProcAddress(module, "SteamUtils");
            if (utilsAccessor == IntPtr.Zero) throw new Exception("Não foi possível confirmar o App ID pela Steam. Nenhuma alteração foi feita.");
            IntPtr utils = ((InterfaceFn)Marshal.GetDelegateForFunctionPointer(utilsAccessor, typeof(InterfaceFn)))();
            if (utils == IntPtr.Zero) throw new Exception("A Steam não disponibilizou a identificação do jogo. Nenhuma alteração foi feita.");
            uint actualAppId = Export<AppIdFn>(module, "SteamAPI_ISteamUtils_GetAppID")(utils);
            if (actualAppId != expectedAppId) throw new Exception("App ID da Steam não corresponde ao jogo selecionado. Nenhuma alteração foi feita.");
            IntPtr userAccessor = IntPtr.Zero;
            foreach (string version in new string[] { "v023", "v022", "v021", "v020" }) {
                userAccessor = GetProcAddress(module, "SteamAPI_SteamUser_" + version);
                if (userAccessor != IntPtr.Zero) break;
            }
            if (userAccessor == IntPtr.Zero) userAccessor = GetProcAddress(module, "SteamUser");
            if (userAccessor == IntPtr.Zero) throw new Exception("Não foi possível confirmar a conta Steam. Nenhuma alteração foi feita.");
            IntPtr user = ((InterfaceFn)Marshal.GetDelegateForFunctionPointer(userAccessor, typeof(InterfaceFn)))();
            if (user == IntPtr.Zero) throw new Exception("A Steam não disponibilizou a conta atual. Nenhuma alteração foi feita.");
            string steamId = Export<SteamIdFn>(module, "SteamAPI_ISteamUser_GetSteamID")(user).ToString();
            if (steamId == "0") throw new Exception("A Steam não devolveu uma conta válida. Nenhuma alteração foi feita.");
            if (mode == "unlock" && steamId != expectedSteamId) throw new Exception("A conta Steam mudou desde a verificação. Nenhuma alteração foi feita.");
            IntPtr stats = IntPtr.Zero;
            if (statsInterface != null) stats = statsInterface();
            else {
                InterfaceFn clientAccessor = Export<InterfaceFn>(module, "SteamClient");
                HandleFn getUser = Export<HandleFn>(module, "SteamAPI_GetHSteamUser");
                HandleFn getPipe = Export<HandleFn>(module, "SteamAPI_GetHSteamPipe");
                ClientStatsFn getStats = Export<ClientStatsFn>(module, "SteamAPI_ISteamClient_GetISteamUserStats");
                IntPtr client = IntPtr.Zero;
                client = clientAccessor();
                if (client == IntPtr.Zero) throw new Exception("Não foi possível obter a interface SteamClient do jogo.");
                foreach (string version in new string[] { "STEAMUSERSTATS_INTERFACE_VERSION013", "STEAMUSERSTATS_INTERFACE_VERSION012", "STEAMUSERSTATS_INTERFACE_VERSION011", "STEAMUSERSTATS_INTERFACE_VERSION010" }) {
                    stats = getStats(client, getUser(), getPipe(), Encoding.ASCII.GetBytes(version + "\0"));
                    if (stats != IntPtr.Zero) break;
                }
            }
            if (stats == IntPtr.Zero) throw new Exception("A Steam não disponibilizou as conquistas deste jogo.");
            IntPtr requestPtr = GetProcAddress(module, "SteamAPI_ISteamUserStats_RequestCurrentStats");
            if (requestPtr != IntPtr.Zero) {
                RequestFn request = (RequestFn)Marshal.GetDelegateForFunctionPointer(requestPtr, typeof(RequestFn));
                request(stats);
            }
            Dictionary<string, bool> available = null;
            for (int attempt = 0; attempt < 40; attempt++) {
                pump();
                uint n = count(stats);
                if (n > 0 && n <= 5000) {
                    Dictionary<string, bool> next = new Dictionary<string, bool>(StringComparer.Ordinal);
                    bool ready = true;
                    for (uint i = 0; i < n; i++) {
                        string key = Utf8(name(stats, i));
                        byte achieved;
                        if (key.Length == 0 || !get(stats, Encoding.UTF8.GetBytes(key + "\0"), out achieved)) { ready = false; break; }
                        next[key] = achieved != 0;
                    }
                    if (ready) { available = next; break; }
                }
                Thread.Sleep(200);
            }
            if (available == null) throw new Exception("Não foi possível ler o estado das conquistas pela Steam. Nenhuma alteração foi feita.");
            Result result = new Result();
            result.ok = true;
            result.appId = actualAppId;
            result.steamId = steamId;
            result.total = available.Count;
            result.achievements = available;
            if (mode == "unlock") {
                if (ids == null || ids.Length != 1) throw new Exception("O envio experimental aceita uma conquista por confirmação.");
                HashSet<string> unique = new HashSet<string>(StringComparer.Ordinal);
                foreach (string id in ids) {
                    if (String.IsNullOrEmpty(id) || !unique.Add(id) || !available.ContainsKey(id))
                        throw new Exception("A seleção contém uma conquista desconhecida para este jogo. Nenhuma alteração foi feita.");
                }
                List<string> changed = new List<string>();
                foreach (string id in ids) {
                    if (available[id]) continue;
                    if (!set(stats, Encoding.UTF8.GetBytes(id + "\0"))) {
                        if (changed.Count > 0) store(stats);
                        throw new Exception("A Steam recusou a conquista " + id + ". As anteriores podem ter sido gravadas.");
                    }
                    changed.Add(id);
                }
                if (changed.Count > 0) {
                    if (!store(stats)) throw new Exception("StoreStats falhou. A gravação não foi confirmada; consulte o estado novamente.");
                    for (int i = 0; i < 50 && storeResult == 0; i++) { Thread.Sleep(100); pump(); }
                    if (storeResult > 1) throw new Exception("StoreStats falhou com o código " + storeResult + ". A gravação não foi confirmada; consulte o estado novamente.");
                    byte saved;
                    result.stored = storeResult == 1 && get(stats, Encoding.UTF8.GetBytes(ids[0] + "\0"), out saved) && saved != 0;
                }
                result.submitted = changed.ToArray();
                result.alreadyUnlocked = ids.Length - changed.Count;
            }
            return result;
        } finally {
            if (initialized) {
                try { Export<VoidFn>(module, "SteamAPI_Shutdown")(); } catch { }
            }
            FreeLibrary(module);
        }
    }
    public class Result {
        public bool ok;
        public uint appId;
        public string steamId;
        public int total;
        public Dictionary<string, bool> achievements;
        public string[] submitted;
        public bool stored;
        public int alreadyUnlocked;
    }
}
'@
  # The library runs inside this process, so a replaced or modified copy is refused.
  $signature = Get-AuthenticodeSignature -LiteralPath $DllPath
  if ($signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notmatch '(^|, )O="?Valve\b') { throw 'Biblioteca da Steam sem assinatura válida da Valve. Nada foi enviado.' }
  $ids = @($inputData.ids | ForEach-Object { [string]$_ })
  $result = [SteamNative]::Run($DllPath, $Mode, $ids, $AppId, [string]$inputData.expectedSteamId)
  [Console]::Out.WriteLine(($result | ConvertTo-Json -Compress -Depth 6))
} catch {
  [Console]::Out.WriteLine((@{ ok = $false; error = $_.Exception.Message } | ConvertTo-Json -Compress))
  exit 1
}
