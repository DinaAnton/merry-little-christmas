# Reindeer Music Box 🎄🦌

A little Christmas music box that runs in your browser.
Pick a carol, or let the reindeer compose a brand-new tune. Watch the toy soldier and the reindeer run along the piano bridge, add your own greeting (the letters dance and it snows!), and save it all as a short video to send as a gift.



Part of the *Merry Little Christmas* project.



## Made with vibe coding

This app was made with **vibe coding**. I did not write the code by hand: I described my ideas in plain words, shared my own artwork (the background, the characters, the buttons and the app icons), tested every version and told the AI what to change. The code was written by an AI assistant, [Claude](https://claude.ai) by Anthropic, in a back-and-forth conversation.

* Idea, art direction, artwork and testing: **Me, Myself and I**
* Code: written by **Claude**, following my instructions and feedback

## What it does

* Choose a carol (Jingle Bells, Silent Night, We Wish You a Merry Christmas) or press **Reindeer composes** for a new random tune
* Tap the piano keys yourself, too
* Type a greeting; its letters dance while the music plays
* **Save as video** records the scene with sound, as an MP4 or WebM file (depending on your browser), ready to download or share
* Works offline once installed, and can be installed like an app on your phone

## Install on your phone

* **Android (Chrome):** open the page, then menu ⋮ → *Install app* (or *Add to Home screen*)
* **iPhone / iPad (Safari):** open the page, tap *Share* → *Add to Home Screen*

## Put it online

Upload **all** the files, keeping the `icons` and `fonts` folders, to any website host that uses **https** (for example Neocities, Cloudflare, GitHub Pages). Then open `index.html` from your site.
Installing and offline mode only work over https, not when you open the file straight from your computer.

If you change a file later, change the version number at the top of `sw.js` (for example `rmb-v1` to `rmb-v2`) so phones pick up the new version.

## Privacy

Everything happens inside your browser. Nothing is uploaded, there is no tracking, and the font is included in the app, so it makes no calls to other websites. Your videos stay on your device until you choose to share them.

## Files

|File|What it is|
|-|-|
|`index.html`|The whole app (artwork included)|
|`manifest.json`|Tells phones how to install the app (name, colors, icons)|
|`sw.js`|Lets the app work offline|
|`icons/`|App icons and favicon|
|`fonts/`|Christmas lettering font|

## Notes

* The carols were written down from memory, so a note or two might not be exactly right. Listen and tell me if something sounds off.
* The black piano keys follow the picture, so they play the sharp notes in order and do not match a real piano exactly.

## Credits

* Artwork: created by Me, Myself and I
* Font: *Mountains of Christmas* by Tart Workshop, Apache License 2.0 (via Fontsource)
* Sound: synthesized in the browser with the Web Audio API

