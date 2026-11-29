# Trim the Tree

A cozy knitted Christmas tree decorating game that runs in the browser and installs on your phone like an app (PWA). Pick a scene and a tree, add decorations, resize and rotate them, then download your tree as a picture and share it.



Part of the *Merry Little Christmas* project.



## Made with vibe coding

This game was built entirely with **vibe coding**. I didn't write the code by hand: I described what I wanted in plain words, and an AI assistant ([Claude](https://claude.ai) by Anthropic) wrote it step by step, while I tested it and kept asking for changes until it felt right.

* **Idea, art direction, all artwork and music:** Me, Myself and I. The tree, scenes, decorations, buttons, title, icons and music are all made and picked by me for this game.
* **Code:** written by Claude through conversation.



## How to play

* Choose a **scene** and a **tree** (on the right, or below the picture on a phone).
* Tap a decoration to add it, or drag it onto the tree with the mouse.
* Tap a decoration on the tree to select it. A small bar appears with **smaller, bigger, rotate left, rotate right and delete**. Hold a button to keep going.
* Drag decorations to move them. The one you touch last always comes to the front.
* **Undo** and **Redo** step back and forward, **Start over** clears the tree.
* **Download** saves your picture (1080 x 1350 PNG). On phones it opens the share sheet, where you can save the picture or send it.
* The purple **Music** button pauses and resumes only the music. The blue **Sounds** button turns the little bell sounds on and off.
* Keyboard: `Delete` removes, `+` and `-` resize, `R` rotates (`Shift+R` the other way), `Ctrl+Z` undoes, `Ctrl+Y` redoes.
* Your tree is saved automatically in the browser, so it is still there when you come back.

## Install it as an app

PWAs only install when served over **HTTPS** (or `localhost` while testing). Opening `index.html` straight from your disk plays the game and even downloads the picture, but won't install it.

* **Android / Chrome:** use the install icon in the address bar or Menu > Install app.
* **iPhone / iPad (Safari):** Share > Add to Home Screen.
* **Desktop Chrome / Edge:** click the install icon in the address bar.

After the first visit everything is cached, so the game works offline.

## Run it locally

```bash
cd trim-the-tree
python3 -m http.server 8080
# then open http://localhost:8080
```

## Put it online

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, your own site). It can live in a sub-folder because every path is relative.

## What's inside

```
index.html            the whole game (HTML, CSS and JavaScript)
assets.js             all the pictures, packed in one file (so saving the picture also works when you open index.html from your disk)
assets/music.mp3      the music
manifest.webmanifest  app name, colors and icons
sw.js                 service worker that makes it work offline
favicon.ico           browser tab icon
icons/                app icons (192, 512, maskable 512, Apple touch icon, small favicons)
```

## Changing things later

The pictures are packed inside `assets.js`, so to change the art or add decorations, send the new pictures to Claude and ask for a new `assets.js`.

After you change any file, open `sw.js` and change `CACHE='trim-the-tree-v1'` to `v2` (then `v3`, and so on). Otherwise people who already installed the game keep seeing the old cached version.

## Credits

* Art, decorations, buttons, title, icons and music: Me, Myslef and I
* Sound effects: generated live in the browser with the Web Audio API (no sound files)
* Font: [Mountains of Christmas](https://fonts.google.com/specimen/Mountains+of+Christmas) and [Fredoka](https://fonts.google.com/specimen/Fredoka) from Google Fonts (they need a connection the first time, then they are cached)
* Code: Claude (Anthropic), through vibe coding

