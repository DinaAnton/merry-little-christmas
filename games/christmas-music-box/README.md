# 🎄 Wind-Up Christmas Magic

A wind-up Christmas tree music box that runs in the browser and installs on a phone as an app (PWA).
Turn the golden key, and the tree spins and plays a carol. As the spring unwinds, the music and the tree slow down, just like a real music box.

> \\\*\\\*Made with vibe coding by Me, Myself and I.\\\*\\\* 🎶
> The idea, the artwork, the background and all the creative direction are hers; the code was written together with Claude (Anthropic) by describing what she wanted, trying it out and asking for changes.



Part of the *Merry Little Christmas* project.



## Features

* Wind the key by dragging it in circles (or tap it for a few seconds of music)
* 4 carols: *Silent Night*, *Jingle Bells*, *Deck the Halls* and *We Wish You a Merry Christmas*
* Pause / Play and a Sound on/off toggle
* The tree turns in 3D from the 4 views of the artwork
* Music-box sound generated live with the Web Audio API (no audio files)
* Works offline once installed, and in portrait and landscape

## Files

|File|What it is|
|-|-|
|`index.html`|The whole app (images are embedded)|
|`manifest.webmanifest`|PWA manifest: name, colors, icons|
|`sw.js`|Service worker for offline use|
|`icons/`|App icons (192, 512, maskable, Apple touch icon, favicons)|
|`favicon.ico`|Browser tab icon|

## Run it

A PWA must be served over **HTTPS** (or `localhost`); opening `index.html` by double-click still plays, but it can't be installed.

Quick local test:

```
cd christmas-music-box-pwa
python3 -m http.server 8000
```

Then open http://localhost:8000.

To put it online for free, upload the folder to Netlify, GitHub Pages, Cloudflare Pages or any static host.

## Install on a phone

* **Android (Chrome):** menu, then *Install app* / *Add to Home screen*
* **iPhone (Safari):** Share, then *Add to Home Screen*

## Notes

* The font (*Mountains of Christmas*) loads from Google Fonts the first time you're online and is then kept for offline use. Without it, a fallback script font is used.
* The carols are traditional public-domain melodies.
* Tapping or dragging the key the first time starts the audio (browsers require a touch before sound can play).

