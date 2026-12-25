# Última Carta

A phone-first shedding card game in Brazilian Portuguese. One page, no backend: the phone that opens the table shuffles, validates every move and sends each player only what they are allowed to see.

**Play:** https://rabrunos.github.io/ultima-carta/

## What it does

- Five decks with the official rules as default: Clássico (108 cards), Sem Piedade (168), Dois Lados (112, double-sided), Só Coringa (112) and Lançador (112).
- Editable house rules: stacking, draw until playable, 7 and 0 swaps, jump-in, bluff challenge, elimination limit, target score and more.
- Any number of players. Extra decks are added automatically.
- Join by QR code or link. The device is recognised, so reopening the link puts a player back in the same seat with the same hand.
- Bots, and pass-the-phone for several people on one device.
- Drag cards from your hand to the table. Effects can be full, light or off, and all sounds are synthesised in the browser.
- Installable as an app, and playable offline against bots.

## How it works

| File | Purpose |
| --- | --- |
| `index.html` | The whole game: rules engine, card drawing, sound, networking and interface |
| `peerjs.min.js` | [PeerJS](https://peerjs.com) 1.5.4 (MIT), direct phone-to-phone connection |
| `qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 (MIT) |
| `sw.js`, `manifest.webmanifest` | Offline cache and installation |
| `test/simulate.js` | Plays bot-only rounds and checks the engine |

PeerJS's free public server only introduces the phones to each other. After that the game travels directly between them. The host needs to keep the page open.

## Test

```sh
node test/simulate.js
```

## Host it

Any static host with HTTPS works. On GitHub Pages: Settings, Pages, deploy from the `main` branch, root folder.

This is an independent fan project. It is not affiliated with or endorsed by Mattel.
