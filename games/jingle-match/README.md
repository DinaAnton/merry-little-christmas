# Jingle Match

A cozy knitted Christmas match-3 game that runs in the browser and installs on your phone like an app (PWA). Swap neighbors to line up sweets and ornaments, melt the snow, and earn up to 3 stars on 30 levels and 30 missions.



Part of the *Merry Little Christmas* project.



## Made with vibe coding

This game was built entirely with **vibe coding**. I didn't write the code by hand: I described what I wanted in plain words, and an AI assistant ([Claude](https://claude.ai) by Anthropic) wrote it step by step, while I tested it and kept asking for changes until it felt right.

* **Idea, art direction, all artwork and music:** Me, Myself and I. The pieces, board tiles, buttons, title, backgrounds and music are all made and picked by me for this game.
* **Code:** written by Claude through conversation.



## How to play

* **Swap** two neighboring pieces by swiping, or by tapping one and then the next. Line up 3 or more of the same to clear them. A **2x2 square** of the same piece clears too.
* **Match 4** (or an L or T shape) to make a golden **Bell**. Swap the Bell with a neighbor and it blasts its whole row and column.
* **Match 5** in a row to make a glowing **Big Bell**. Swap it with a piece to clear every piece of that kind. Swap it with another bell to clear the whole board.
* **Levels** (30) have a goal and a limited number of moves: reach a score, collect pieces, or melt the snow. Later collect levels also ask for a special move.
* **Missions** (30) are short, exact orders, for example "clear 4 gifts and 3 peppermints", "make a golden bell", "clear a 2x2 square", "set off 2 bells" or "chain 3 matches in one move". Only what the mission asks for counts. The faster you finish, the more stars you get.
* Buttons: **Home** (back to the list), **Hint**, **Shuffle** (3 per level), **Retry**. The purple button turns the music on and off, the blue one turns the sounds on and off.
* Your stars and unlocked levels and missions are saved in the browser.

## Install it as an app

PWAs only install when served over **HTTPS** (or `localhost` while testing). Opening `index.html` straight from your disk plays the game, but won't install it.

* **Android / Chrome:** use the install icon in the address bar or Menu > Install app.
* **iPhone / iPad (Safari):** Share > Add to Home Screen.
* **Desktop Chrome / Edge:** click the install icon in the address bar.

After the first visit everything is cached, so the game works offline.

## Run it locally

```bash
cd jingle-match
python3 -m http.server 8080
# then open http://localhost:8080
```

## Put it online

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, your own site). It can live in a sub-folder because every path is relative.

## What's inside

```
index.html            the whole game (HTML, CSS and JavaScript)
manifest.webmanifest  app name, colors and icons
sw.js                 service worker that makes it work offline
favicon.ico           browser tab icon
icons/                app icons (192, 512, maskable 512, Apple touch icon, small favicons)
assets/               backgrounds, pieces, board tiles, buttons, title and the music
```

## Changing things later

* Pictures and music live in `assets/`. Replace a file with another one of the same name and size to swap it.
* Level goals are made by the `levelDef` function, and the missions are the `MIS` list, both near the top of the script in `index.html`.
* After you change any file, open `sw.js` and change `CACHE='jingle-match-v1'` to `v2` (then `v3`, and so on). Otherwise people who already installed the game keep seeing the old cached version. If you add or rename a file in `assets/` or `icons/`, add it to the `FILES` list in `sw.js` too.
* The app icon and the favicon were put together from the game's own pieces and tiles. Replace the files in `icons/` and `favicon.ico` with your own artwork any time.

## Credits

* Art, pieces, board tiles, buttons, title, backgrounds and music: Me, Myself and I
* Sound effects: generated live in the browser with the Web Audio API (no sound files)
* Font: [Mountains of Christmas](https://fonts.google.com/specimen/Mountains+of+Christmas) and [Fredoka](https://fonts.google.com/specimen/Fredoka) from Google Fonts (they need a connection the first time, then they are cached)
* Code: Claude (Anthropic), through vibe coding

