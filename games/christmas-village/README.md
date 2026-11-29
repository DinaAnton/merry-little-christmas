# 🎄 Christmas Village

A cozy advent-calendar web app. From **December 1st** a new piece appears in a snowy little village every day, and on **December 25th** the whole village comes alive: heavy snow, a warm glow, jingle bells, a "Ho ho ho!" and Santa's sleigh flying across the sky.

Works in any modern browser, installs on phones and computers like an app (PWA), works offline, and adapts to portrait and landscape screens.



Part of the *Merry Little Christmas* project.

\---

## Made with vibe coding

This project was made with **vibe coding**: I described what I wanted in plain language, reacted to what I saw, and kept steering until it felt right. The code was written by an AI assistant (**Claude, by Anthropic**) from my directions, while the idea, art direction, choices and testing are mine.

* **Idea, direction and taste:** Me, Myself and I
* **Code:** written with Claude (Anthropic) through conversation
* **Illustrations and app icon:** AI-generated images created from my prompts, then cut out and placed by the code
* **Sound:** synthesized in the browser (no audio files)

\---

## How it behaves

|When|What visitors see|
|-|-|
|January to November|A calm teaser: an empty snowy valley, a twinkling star and one snowy tree, with the message *"Coming in December"*|
|December 1 to 24|The village of that day, with one new piece per day (the date comes from the visitor's own device, so it follows their time zone)|
|December 25 to 31|The finished village, snow, glow, Santa's sleigh, "Merry Christmas!" and sound|
|January 1|Back to the teaser|

* The thermometer on the right is **read-only** for visitors: it simply shows progress.
* **Sound** starts automatically on the 25th. Browsers only allow audio after a first tap or click, so it begins on the visitor's first interaction. The bell button turns the music on or off at any time, and the choice is remembered.
* The snowflake button turns falling snow and animations on or off. If a device has "reduce motion" enabled, animations start off.
* Tap or hover the small **i** next to the title to read what the app is.

## Testing it yourself

Open **`preview-only-for-me.html`** in a browser. It unlocks the thermometer so you can step through every day (arrow buttons, or the up/down keys). **Do not upload this file** to your website, it is only for you.

## Files

```
index.html                  the whole app (images, fonts, snow and sound are inside)
manifest.webmanifest        PWA manifest (name, colours, icons, any orientation)
sw.js                       service worker (offline support)
favicon.ico                 browser tab icon
icons/                      app icons (192/512, maskable, Apple touch icon, favicons)
preview-only-for-me.html    private test copy with all days unlocked
README.md                   this file
```

## Publishing

A PWA needs **HTTPS**. Any static host works, for free:

1. **GitHub Pages**, **Netlify** or **Cloudflare Pages**: upload the folder contents (not `preview-only-for-me.html`).
2. Open the site on your phone.

### Install on a phone

* **Android (Chrome):** menu, then *Install app* / *Add to Home screen*.
* **iPhone / iPad (Safari):** Share button, then *Add to Home Screen*.
* **Desktop (Chrome / Edge):** install icon at the right end of the address bar.

### Updating

If you change `index.html` after publishing, also change `VERSION` in `sw.js` (for example `christmas-village-v2`) so phones refresh their saved copy.

## Notes

* On iPhones the sound is silent while the side "silent" switch is on.
* The "Ho ho ho!" uses the device's built-in English voice when available.
* The whole village lives in one `index.html`. Images are embedded as WebP, fonts are embedded, nothing is downloaded from the internet.

## Credits and licenses

* Fonts (embedded): **Fredoka**, **Mountains of Christmas** and **Nunito Sans**, all under the SIL Open Font License 1.1.
* Illustrations and icon: AI-generated. Please check the terms of the image tool you used before using the project commercially.
* Code: written with Claude. Add your own license here (for example MIT, or "All rights reserved").

Made with ❄️ and vibe coding.

