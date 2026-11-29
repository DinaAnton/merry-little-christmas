# Escape from the Snowglobe ❄️🎄

A cozy Christmas click-and-point escape game. An elf is trapped inside a magic snowglobe. Find the hidden keys, solve a few simple puzzles and open the little door to set the elf free.

It is a **PWA**: you can install it on your phone or computer and play it offline, with its own icon.



Part of the *Merry Little Christmas* project.



## Made with vibecoding

I made this game with **vibecoding**. I came up with the idea and the look of the game and supplied the artwork and the music. The code was written by describing what I wanted, in plain words, to an AI assistant ([Claude](https://claude.ai) by Anthropic), then testing it and asking for changes, over and over, until it felt right. I did not write the code by hand.

## How to play

* Tap or click anything in the snowglobe to look around.
* Keys and the carrot go into your bag at the bottom. Tap an item in the bag to pick it up, then tap where you want to use it.
* Tap the elf if you need a hint.
* Tap the sky to shake the snowglobe. After you win you can shake it as much as you like.
* 🎵 turns the music on or off and 🔊 turns the sound effects on or off. They are two separate buttons, and the game remembers your choice.

<details>
<summary>Walkthrough (spoilers!)</summary>

1. Light the four tree lights in the order of the colours on the tail of the snowman's scarf, top to bottom: red, yellow, green, blue. A star key appears at the top of the tree.
2. Search the bush for a carrot, pick it from your bag and give it to the snowman. He gives you a heart key.
3. Use each key on the door to open its lock. Both locks open the door.
4. Secret: tap the lantern to see the bell melody, ring the four bells in that order (2nd, 4th, 1st, 3rd) and the gift turns into a music box.

</details>

## Files

```
index.html            the whole game (artwork is embedded inside)
manifest.webmanifest  PWA settings: name, colours, icons
sw.js                 service worker: offline support
icons/                favicon, app icons, maskable icon, Apple touch icon
audio/                background music
```

## Run it locally

A service worker only works over `http://localhost` or `https://`, not by double-clicking the file, so start a tiny server in this folder:

```
python3 -m http.server 8080
```

then open [http://localhost:8080](http://localhost:8080). (Opening `index.html` directly still plays the game, just without offline support.)

## Put it online

Upload the whole folder to any static host that serves **HTTPS** (GitHub Pages, Netlify, Cloudflare Pages, your own site). It can live in a sub-folder; all paths are relative.

## Install it as an app

* **Android / Chrome:** menu → *Install app* (or *Add to Home screen*).
* **iPhone / iPad (Safari):** Share → *Add to Home Screen*.
* **Desktop Chrome / Edge:** install icon at the right end of the address bar.

## Updating

If you change any file, open `sw.js` and change `CACHE = 'snowglobe-v1'` to `'snowglobe-v2'` (and so on), so that players get the new version instead of the saved one.

## Credits and notes

* Idea, artwork and music: supplied by Me, Myself and I. If you publish this, make sure you have the rights to all the images and the music you use.
* Code: written with Claude through vibecoding (see above).
* Fonts: *Mountains of Christmas* and *Emilys Candy* from Google Fonts (SIL Open Font License), loaded online and kept for offline use after the first visit.
* Sound effects and the little win melody are generated in the browser. The background music file is `audio/magic-snowglobe.mp3`; replace it with another mp3 of the same name to change the music.

