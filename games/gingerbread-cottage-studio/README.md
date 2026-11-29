# Gingerbread Cottage Studio 🍪🎄

A cozy little decorating game: you get a bare gingerbread cottage and a toolbox full of candy, icing, cookies and Christmas extras. Drag them onto the house, resize and rotate them until it looks just right, then **download your creation as a picture**.



Part of the *Merry Little Christmas* project. 



## How to play

* Pick a tab in the toolbox (**Candy, Icing, Cookies, Extras**) and drag a treat onto the cottage. A single click/tap also adds one.
* Tap a decoration to select it: use the round handles to **rotate** (green) and **resize** (red), or the buttons below the scene (smaller, bigger, rotate, flip, bring to front, delete).
* **Undo** takes back your last move, **Clear** empties the cottage.
* **Download** saves a PNG of your cottage. **Sound** and **Music** can be switched on and off.

## ✨ Made with vibe coding

This game was built through **vibe coding**: I described what I wanted in plain language, supplied my own artwork and music, and iterated together with an AI assistant ([Claude](https://claude.ai) by Anthropic) until it felt right, without writing the code by hand. Every idea, drawing and design decision is mine; the AI wrote and refined the code.

## Files

|File|What it is|
|-|-|
|`index.html`|The whole game in one file (code, artwork and music embedded)|
|`manifest.webmanifest`|PWA manifest (name, colours, app icons)|
|`sw.js`|Service worker, so the game works offline once opened|
|`favicon.ico`, `icons/`|Browser favicon and mobile / app icons|

## Install it on your phone (PWA)

1. Upload the whole folder to a web host that uses **HTTPS** (keep the files together in the same folder).
2. Open the page on your phone.

   * **Android / Chrome:** menu ⋮ → *Install app* (or *Add to Home screen*).
   * **iPhone / Safari:** Share button → *Add to Home Screen*.
3. It now opens full screen like an app and works offline.

To test on your computer: run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Updating

If you change `index.html`, bump the version in `sw.js` (`const V='gcs-v1'` → `gcs-v2`) so phones pick up the new files.

