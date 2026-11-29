# ❄️ Snowball Toss

A cozy, knitted Christmas game. Drag back, aim the arc, pick your power and fling snowballs at bells, presents, candy canes and lanterns. Two little elves, eight levels, and a lot of yarn.

**Built entirely with vibe coding.** I described the game in plain language and an AI (Claude, by Anthropic) wrote all of the code. No hand-written code, just ideas, feedback and a lot of "make it cuter" until it felt right.



Part of the *Merry Little Christmas* project.



## How to play

* **Drag backwards** from anywhere on the screen, like a slingshot, then let go.
* The **direction** sets the arc, the **length of your drag** sets the power.
* The white dotted path shows the first part of the flight, and the knitted arrow shows where the snowball will leave.
* Clear every target before you run out of snowballs. Use fewer snowballs for up to 3 stars.
* **Rocks** block your snowball. **Ice** shatters (+50) and lets the snowball keep flying.
* The speaker and note buttons switch sound effects and music on or off.

## Install it as an app (PWA)

Once the folder is hosted over HTTPS (see below), open the link on your phone or computer:

* **Android / Chrome / Edge:** menu → *Install app* (or *Add to Home screen*).
* **iPhone / iPad (Safari):** Share → *Add to Home Screen*.

After the first visit the whole game, music included, works offline.

## Run it locally

Service workers need a web server (opening `index.html` by double-click won't install the app). From this folder:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Put it online for free

Upload the folder's contents (keep the structure) to any static host:

* **GitHub Pages:** push the files to a repo → *Settings → Pages* → deploy from the main branch.
* **Netlify / Cloudflare Pages:** drag and drop the folder in their dashboard.

`index.html` must be at the root of the site, next to `sw.js` and `manifest.webmanifest`.

## What's inside

```
index.html            the whole game (HTML5 canvas, plain JavaScript, no libraries)
manifest.webmanifest  app name, colors and icons
sw.js                 service worker for offline play
assets/               knitted sprites, background and the music track
icons/ favicon.ico    app and browser icons
fonts/                Mountains of Christmas and Fredoka (SIL Open Font License)
```

When you change any file, bump `VERSION` at the top of `sw.js` so installed copies refresh.

## Credits

* Code: written by Claude (Anthropic) through vibe coding.
* Artwork, icons and music: supplied by Me, Myself and I.
* Fonts: [Mountains of Christmas](https://fonts.google.com/specimen/Mountains+of+Christmas) and [Fredoka](https://fonts.google.com/specimen/Fredoka), both under the SIL Open Font License 1.1.

