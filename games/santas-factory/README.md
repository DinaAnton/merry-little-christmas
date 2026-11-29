# Santa's Factory: Sorting Chaos

A Christmas sorting game made entirely by **vibecoding**: the whole game was built through a conversation with an AI, no hand-written code.
The elves mixed up the presents on the conveyor belt. Drag each gift into the right sack by color or shape before time runs out, then watch Santa load up his sleigh and take off!



Part of the *Merry Little Christmas* project.



## Run it

* Quick: open `index.html` in your browser (the game works, but PWA install and offline mode need a server).
* Recommended: in this folder run `python3 -m http.server 8000` and open http://localhost:8000

## Controls

* Mouse or touch: drag gifts into the sacks
* P / Esc: pause, M: music on/off, S: sound effects on/off

## Tweak the game

* `js/game.js` (top): `LEVELS` (time, speed, spawn rate), `starsFor()` (star thresholds), `sacksFor()` (sacks loaded)
* Replace any PNG in `assets/` with your own art (same file name)
* All sounds are synthesized in `js/audio.js`, no audio files needed
* Want a real Santa voice? Put your own recording at `assets/hohoho.mp3` and the game plays it instead of the synthesized "Ho ho ho!"

## PWA

`manifest.json` (landscape, fullscreen), `sw.js` (offline cache) and `icons/` are included.
Serve the folder over HTTPS to install it. When you change any file, bump `VERSION` in `sw.js`.

## Credits

Vibecoded with Claude. Artwork supplied by the author.

