<div align="center">

<img src="icon.svg" width="96" alt="">

# Atlas · Steam Achievements

Browse the achievements of your whole Steam library and unlock the ones you choose.<br>
Runs only on your Windows PC, and warns you before touching competitive games or games with anti-cheat.

[English](#english) · [Português](#português)

<img src="docs/home.jpg" width="860" alt="Atlas home page with the games closest to 100% and the latest achievements">

</div>

## English

> [!WARNING]
> **Use Atlas at your own risk.** Unlocking achievements with a tool can get your account
> banned or penalized by Steam, by an anti-cheat or by a game's developer, above all in
> competitive games. Atlas, its author and its contributors are not responsible for any
> ban, penalty, lost progress or other damage. If you do not accept that, do not use it.

### What it does

- Shows every game Steam has cached on this PC, installed or not, with cover art,
  progress and unlock dates.
- Opens on the games ready to unlock, the ones closest to 100% and your latest achievements.
- Shows how rare each achievement is. Search, filter and sort games and achievements.
- Unlocks the achievements you select, one or all of the missing ones. It sends
  one at a time, checks each with Steam, and stops if a result is uncertain.
- Keeps the queue going if you close the browser tab, and keeps a history of what it sent.
- Shows which Steam account is signed in, and sends nothing if it changed since.
- English by default, Portuguese in one click. Nothing to install.

<img src="docs/game.jpg" width="860" alt="Achievement list for one game, with rarity and unlock dates">

### Safety checks

Browsing only reads files Steam already keeps on your PC. It does not connect to
your account. Unlocking does connect to Steam as the game.

Atlas shows a ban warning, and sends only after you accept it, when:

- the Steam store lists the game as VAC protected, an MMO, competitive online or
  online only (solo games with co-op show no warning);
- there are anti-cheat files in the game folder.

Atlas always refuses, with no override, when:

- any Steam game is running, checked before every achievement and again right before
  connecting, because unlocking with a game open can crash it;
- the achievement is protected, meaning only the game's servers may grant it;
- any of these checks cannot be done.

**No tool can guarantee there will be no penalty**, even in a game with no warning.
Steam records the time of every unlock, and a game's developer can act on its own.
Atlas does not hide or disguise what it does.

### How it works

- A small local server on `127.0.0.1:47621` that rejects requests from any other
  origin. No Atlas account, no login.
- Rarity, icons, game modes and a few missing names come from public Steam pages;
  only the App ID is sent.
- Unlocking uses your open Steam session and the Steamworks DLL from the game,
  calling `SetAchievement` and `StoreStats`, normally in one connection per achievement. If that copy is too old, it uses the
  one from another installed game that has no ban warning. Nothing is patched or injected.
  The DLL is only loaded with a valid Valve signature.
- It does not touch stats, playtime or inventory. It cannot undo an unlock.
- Attempts to unlock are logged locally in `logs/atlas-events.jsonl`, which feeds the history.

### Getting started

1. Download `Atlas-<version>-windows-x64.zip` from the [latest release](https://github.com/lucianookdp/atlas-steam-achievements/releases/latest)
   and extract it, keeping all files together. Node.js is included. Open Steam.
2. Double-click **`Abrir Atlas.cmd`**. Keep the console open; the app opens at
   [127.0.0.1:47621](http://127.0.0.1:47621). **`Somente leitura.cmd`** opens it with unlocking switched off.
3. Pick a game, select achievements and click **Unlock**.

A game that is missing or has no list needs to be opened once through Steam.
Close the console to stop Atlas. `npm test` runs on simulated data, without
touching your Steam account.

To run from the source code, install [Node.js 18.17+](https://nodejs.org/) and open the same file.
`npm run package` builds the release ZIP.

**License:** [zlib License](LICENSE.txt).

## Português

> [!WARNING]
> **Use o Atlas por sua conta e risco.** Desbloquear conquistas com uma ferramenta pode
> levar a ban ou punição pela Steam, por um anti-cheat ou pelo desenvolvedor do jogo,
> principalmente em jogos competitivos. O Atlas, seu autor e seus colaboradores não se
> responsabilizam por nenhum ban, punição, perda de progresso ou outro dano. Se você não
> aceita isso, não use.

### O que faz

- Mostra todos os jogos que a Steam guardou neste PC, instalados ou não, com
  capa, progresso e datas.
- Abre nos jogos prontos para desbloquear, nos mais perto do 100% e nas suas últimas conquistas.
- Mostra o quanto cada conquista é rara. Busca, filtra e ordena jogos e conquistas.
- Desbloqueia as conquistas que você escolher, uma ou todas as que faltam. Envia
  uma por vez, confere cada uma com a Steam e para se o resultado for incerto.
- Continua a fila se você fechar a aba do navegador e guarda um histórico do que enviou.
- Mostra qual conta Steam está conectada e não envia nada se ela tiver mudado.
- Em inglês por padrão, português em um clique. Nada para instalar.

### Travas de segurança

Consultar só lê arquivos que a Steam já guarda no seu PC, sem conectar na sua
conta. Desbloquear conecta à Steam como o jogo.

O Atlas mostra um aviso de ban, e só envia depois que você aceita, quando:

- a loja da Steam indica VAC, MMO, modo competitivo online ou jogo só online
  (jogos solo com co-op não mostram aviso);
- há arquivos de anti-cheat na pasta do jogo.

O Atlas sempre recusa, sem opção de ignorar, quando:

- há qualquer jogo da Steam aberto, conferido antes de cada conquista e de novo logo antes
  de conectar, porque desbloquear com um jogo aberto pode derrubá-lo;
- a conquista é protegida, ou seja, só o servidor do jogo pode liberar;
- não dá para fazer alguma dessas conferências.

**Nenhuma ferramenta garante que não haverá punição**, nem em um jogo sem aviso. A Steam
registra o horário de cada desbloqueio, e o desenvolvedor do jogo pode agir por conta
própria. O Atlas não esconde nem disfarça o que faz.

### Como funciona

- Um pequeno servidor local em `127.0.0.1:47621` que recusa pedidos de qualquer
  outra origem. Sem conta do Atlas, sem login.
- Raridade, ícones, modos de jogo e alguns nomes que faltam vêm de páginas
  públicas da Steam; só o App ID é enviado.
- O desbloqueio usa a sua sessão aberta da Steam e a DLL Steamworks do jogo, com
  `SetAchievement` e `StoreStats`, normalmente em uma conexão por conquista. Se essa cópia for antiga demais, usa a de outro
  jogo instalado sem aviso de ban. Nada é alterado ou injetado.
  A DLL só é carregada com assinatura válida da Valve.
- Não mexe em estatísticas, horas jogadas ou inventário. Não desfaz um desbloqueio.
- As tentativas de desbloqueio ficam registradas em `logs/atlas-events.jsonl`, de onde sai o histórico.

### Como usar

1. Baixe `Atlas-<versão>-windows-x64.zip` na [versão mais recente](https://github.com/lucianookdp/atlas-steam-achievements/releases/latest)
   e extraia, mantendo os arquivos juntos. O Node.js já vem incluído. Abra a Steam.
2. Dê dois cliques em **`Abrir Atlas.cmd`**. Deixe o terminal aberto; o app abre em
   [127.0.0.1:47621](http://127.0.0.1:47621). **`Somente leitura.cmd`** abre com o desbloqueio desligado.
3. Escolha um jogo, selecione as conquistas e clique em **Desbloquear**.

Se um jogo não aparecer ou estiver sem lista, abra-o uma vez pela Steam. Feche o
terminal para encerrar. `npm test` usa dados simulados, sem acessar sua conta Steam.

Para rodar pelo código, instale o [Node.js 18.17+](https://nodejs.org/) e abra o mesmo arquivo.
`npm run package` monta o ZIP da versão.

**Licença:** [zlib License](LICENSE.txt).

---

Atlas is not affiliated with Valve or Steam. Game names and art belong to their owners.
