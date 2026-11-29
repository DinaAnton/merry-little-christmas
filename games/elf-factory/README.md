# 🛷 Elf Factory: Toy Catcher

A cozy, knit-art Christmas catch game that runs in your browser and installs on your phone like an app (PWA).
The elves are tossing out presents! Slide Santa's sleigh left and right, catch the good stuff and dodge the broken things before the 60 seconds run out.



Part of the *Merry Little Christmas* project.



## How to play

* **Catch these:** gifts and sweets (+10 points), clocks (+5 seconds)
* **Avoid these:** the broken globe (−10 points) and the torn box (−5 seconds)
* Steer the sleigh with the **arrow keys**, or **drag with your finger** on a phone
* Beat your **high score** (it is saved on your device)
* The sky goes from morning to night while you play

## Features

* 60-second rounds with Pause and End game buttons
* Cozy Christmas music and sound effects, each with its own on/off switch, so you can keep the sounds without the music
* Works on phones, tablets and computers
* Works offline once it has been opened for the first time
* Installable on iPhone, Android and desktop

## Play it

Open the game's web address in your browser. A PWA needs to be served over **HTTPS** (or `localhost`), so it will not install if you just double-click `index.html`. The game itself still runs that way, but without installing or offline mode.

## Install it on your phone

* **iPhone / iPad (Safari):** Share button → **Add to Home Screen**
* **Android (Chrome):** menu (⋮) → **Install app** / **Add to Home screen**
* **Desktop (Chrome / Edge):** the install icon in the address bar

## Run it locally

```bash
cd elf-factory-pwa
python3 -m http.server 8000
# then open http://localhost:8000
```

## Put it online (free)

Upload the whole folder to any static host that serves HTTPS, for example GitHub Pages, Netlify, Cloudflare Pages or Vercel. There is no build step. The `.nojekyll` file is there for GitHub Pages.

## What is inside

```
index.html            the whole game (HTML, CSS and JavaScript in one file)
manifest.webmanifest  app name, colours and icons
sw.js                 service worker (offline mode)
favicon.ico           browser tab icon
icons/                app icons (standard, maskable and Apple touch icon) and favicons
img/                  artwork and the music track
```

If you change any file, bump `VERSION` at the top of `sw.js` so that players get the update.

Fonts (Mountains of Christmas and Fredoka) are loaded from Google Fonts. They are cached after the first visit; if the very first visit is offline, the game uses a system font instead.

## Made with vibe coding

This game was made entirely through **vibe coding**: no code was written by hand. I described what I wanted in plain language (the mood, the rules, how it should feel), supplied the artwork and music, and then kept giving feedback ("make the bad things look broken", "add a pause button", "change the music") while **Claude** (an AI assistant made by Anthropic) wrote and revised the code, tested it and packaged it as a PWA.



## Credits

* Idea, art direction, artwork and music: Me, Myself and I
* Code, testing and PWA packaging: Claude (Anthropic), guided by Me, Myself and I

## License

No license has been chosen yet. Add a `LICENSE` file before sharing the code publicly, and check that you have the right to share the music and artwork.

