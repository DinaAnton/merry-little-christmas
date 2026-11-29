# Elf Jump: The Great Ornament Escape

A Christmas doodle-jump game that runs in the browser and installs on your phone as a PWA.

An elf is trying to decorate the tallest Christmas tree in the world. He hops from branch to branch on his own — you steer him left and right, collect stars, and dodge the evil broken gifts until you reach the big star at the very top of the tree.



Part of the *Merry Little Christmas* project.



## Built with vibe coding

**I made this game with vibe coding.** I didn't write the code by hand: I described the idea, the look, the rules and the difficulty in plain language, supplied the artwork, and an AI coding assistant (Claude) wrote and iterated on the code while I played it, gave feedback and asked for changes ("make it easier", "use this tree", "make it a PWA"). Everything here — gameplay, sound effects, PWA setup and this README — came out of that conversation.

## How to play

* **Steer** the elf with the mouse, your finger (touch and drag), or the **← / →** (or **A / D**) keys.
* The elf jumps automatically whenever he lands on something.
* Collect **stars** for points. Height in metres counts too.
* Avoid the **evil broken gifts** (three different versions). Touching one hurts the elf, and after your last life you lose.
* Don't step on **frozen branches** — they snap.
* Helpful pick-ups: the **candy cane** (big bounce), the **gift spring** (huge bounce) and the **jetpack** (short flight).
* Reach the **big star on the treetop** (1800 m) to win.
* **P** or **Esc** pauses, **M** toggles sound. Your best score is saved in the browser.

## Run it locally

The game is plain HTML, CSS and JavaScript — no build step and no dependencies.

```bash
cd elf-jump
python3 -m http.server 8080
# open http://localhost:8080
```

A local server is needed for the PWA features (service worker). You can also just open `elf-jump-standalone.html`, a single file with every image embedded, to play without a server (no installing or offline caching in that mode).

## Install it as an app (PWA)

Host the folder anywhere that serves **HTTPS** (GitHub Pages, Netlify, Cloudflare Pages, Vercel, …), then:

* **Android / Chrome:** open the page, then menu → *Install app* (or *Add to Home screen*).
* **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
* **Desktop Chrome / Edge:** click the install icon in the address bar.

Once it has loaded one time, the game works fully **offline**.

### Publishing updates

The service worker caches the game files. When you change anything, open `sw.js` and bump the cache name, for example `elf-jump-v1` → `elf-jump-v2`, so installed copies pick up the new version. If you add or rename an image, update the `ASSETS` list there too.

## Project structure

```
index.html              the whole game (canvas, logic, sound)
manifest.webmanifest    PWA manifest (name, colours, icons)
sw.js                   service worker (offline cache)
favicon.ico, favicon-32.png
icons/                  app icons (192/512, maskable, Apple touch icon)
img/                    sprites and backgrounds (WebP)
```

## Technical notes

* Drawn on a single HTML5 canvas at a logical 400×800 resolution, scaled to fit any screen.
* All sound effects and the background music are generated in code with the Web Audio API — there are no audio files.
* The high score is stored in `localStorage`.
* Test mode: add `?test` to the URL and press **T** while playing to jump near the treetop and see the ending.

