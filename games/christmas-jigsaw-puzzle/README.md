# Christmas Jigsaw Puzzle

A cozy Christmas jigsaw puzzle that runs in the browser and installs on your phone like an app (PWA). Drag the pieces onto the picture and they click into place when they fit.



Part of the *Merry Little Christmas* project.



## Made with vibe coding

This game was built entirely with **vibe coding**. I didn't write the code by hand: I described what I wanted in plain words, and an AI assistant ([Claude](https://claude.ai) by Anthropic) wrote it step by step, while I tested it and kept asking for changes until it felt right.

* **Idea, art direction, all artwork, icons and music:** Youbis. The pictures, icons and music are all made and picked by me for this game.
* **Code:** written by Claude through conversation.





## How to play

* Pick one of the **4 pictures** and one of the **4 levels**: Easy 3x3 (9 pieces), Medium 4x4 (16), Hard 5x5 (25), Expert 6x6 (36).
* Drag a piece onto the picture. When it is close enough to the right spot, it snaps in and locks.
* **Guide** shows a faint picture behind the frame, **Hold to peek** shows the finished picture while you press it, and **Shuffle again** scatters the pieces anew.
* **Hint** lights up the next piece to place and shows its spot. The order it suggests is the usual jigsaw way: corners first, then edges, then the middle. **Solve for me** places all the pieces by itself, and you can press it again to stop. If you use the helper, the best time is not saved.
* When you finish, you can download the picture.
* **Music: On / Off** switches the music, and your choice is remembered.
* Your progress is saved automatically for each picture and level, so you can leave and come back. Your best time is saved too.

## Install it as an app

PWAs only install when served over **HTTPS** (or `localhost` while testing). Opening `index.html` straight from your disk plays the game, but won't install it.

* **Android / Chrome:** use the install icon in the address bar or Menu > Install app.
* **iPhone / iPad (Safari):** Share > Add to Home Screen.
* **Desktop Chrome / Edge:** click the install icon in the address bar.

After the first visit everything is cached, so the game works offline, music included.

## Phone turned on its side

The game works in portrait and landscape. Turn your phone sideways and the layout changes: the controls move to a column next to the picture, so everything fits on the screen. You can turn it back and forth at any time without losing your place.

## Run it locally

```bash
cd christmas-jigsaw-puzzle
python3 -m http.server 8080
# then open http://localhost:8080
```

## Put it online

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, your own site). It can live in a sub-folder because every path is relative.

## What's inside

```
index.html            the whole game (HTML, CSS and JavaScript)
manifest.webmanifest  app name, colors, icons and screenshot
sw.js                 service worker that makes it work offline
favicon.ico           browser tab icon
icons/                app icons (192, 512, maskable 512, Apple touch icon, small favicons) and the screenshot
assets/               the 4 pictures and the music
```

## Changing things later

* Pictures and music live in `assets/`. Replace a file with another one of the same name to swap it. The 4 pictures are listed in the `IMGS` list near the top of the script in `index.html`.
* After you change any file, open `sw.js` and change the `v1` at the end of `CACHE` to `v2` (then `v3`, and so on). Otherwise people who already installed the game keep seeing the old cached version. If you add or rename a file in `assets/` or `icons/`, add it to the `FILES` list in `sw.js` too.

## Credits

* Pictures, icons and music: Me, Myself and I
* Font: [Fredoka](https://fonts.google.com/specimen/Fredoka) from Google Fonts (it needs a connection the first time, then it is cached)
* Code: Claude (Anthropic), through vibe coding

