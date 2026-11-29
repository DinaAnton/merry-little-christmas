# Merry Christmas Coloring Book

A Christmas coloring book that runs in the browser and installs on your phone like an app (PWA).
Pick a picture, pick a color, and paint with the brush or the paint bucket.

> \\\*\\\*Written with vibe coding by Me, Myslef and I.\\\*\\\* I described what I wanted in plain words and
> Claude (an AI assistant made by Anthropic) wrote the code and the drawings while I tested,
> asked for fixes, and decided how it should look.



Part of the *Merry Little Christmas* project.



## Features

* 17 Christmas pictures: tree, snowman, gifts, bauble, cottage, Santa, bell, reindeer,
candy cane, stocking, wreath, gingerbread man, village, cozy fireplace, carolers, angel and hot cocoa
* Brush with adjustable size, paint bucket, eraser, undo and clear
* "Stay inside the lines" mode for the brush
* 20 colors plus a color picker for your own color
* Your painting is saved automatically on your device, one per picture
* **Save picture** button that downloads your painting as a PNG
* **Upload photo**: paint on top of your own picture (a PNG with a transparent background works well)
* Background music with an on/off switch
* Works offline after the first visit, light and dark theme

## Run it

There is no build step and nothing to install. A service worker needs a web server, so do not open
`index.html` by double-clicking it. From this folder run:

```bash
python3 -m http.server 8080
```

then open [http://localhost:8080](http://localhost:8080).

## Put it online

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, your own server).
The site must be served over **https** for installing and offline mode to work.

## Install on a phone

* **Android (Chrome):** open the site, then tap the *Install app* button or Menu, then *Add to Home screen*.
* **iPhone (Safari):** open the site, tap Share, then *Add to Home Screen*.

## Files

|File|What it does|
|-|-|
|`index.html`|The whole app: page, styles, drawings and code|
|`manifest.webmanifest`|App name, colors and icons for installing|
|`sw.js`|Service worker that caches the app for offline use|
|`favicon.png`, `favicon.ico`|Browser tab icon|
|`icons/`|App icons, iPhone home screen icon and a preview image|
|`music/christmas-music.mp3`|Background music|

To change the music, replace `music/christmas-music.mp3` (keep the same name) and raise the
`CACHE` version number in `sw.js` so phones pick up the new file.

## Credits and notes

* Pictures are drawn in code as simple SVG outlines.
* The font is *Mountains of Christmas* from Google Fonts. It loads from the internet the first time
and is then kept for offline use.
* The music and the app icon were supplied by Me, Myself and I. Make sure you have the right to share them
before publishing this project.

