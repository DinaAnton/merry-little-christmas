# 🎄 Santa’s Little Music Corner

A tiny Christmas piano that runs in the browser and installs on your phone like an app (PWA).
Tap the keys, record your own little tune, play it back, and download it as a `.wav` file.

> \\\*\\\*Made with the help of AI (vibe coding).\\\*\\\*
> I built this project together with an AI assistant (Claude by Anthropic) by describing what I wanted
> in plain words and iterating on the result – I did not hand-write the code.



Part of the *Merry Little Christmas* project.



## Features

* 8 white + 5 black piano keys: tap/click them, or use the computer keyboard
(`A S D F G H J K` for the white keys, `W E T Y U` for the black keys)
* **Play the example** – a short built-in Christmas melody, with a speed slider
* **Record my tune → Play my tune** – record what you play and hear it back
* **Download My Tune** – saves your recording as `my-christmas-tune.wav`
(on phones it opens the share sheet, so you can save it or send it)
* Volume slider, pause / stop / clear
* Works in portrait **and** landscape; in landscape the controls move to the side and the piano gets bigger
* Installable and works offline (service worker)
* Falling snow ❄️ (respects the “reduce motion” setting)

## Run it

It is plain HTML/CSS/JS – no build step, no dependencies.

For installing as an app the files must be served over **HTTPS** (or `localhost`):

```bash
# quick local test
python3 -m http.server 8080
# then open http://localhost:8080
```

### Put it online (free options)

* **Netlify Drop** – drag the whole folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop)
* **GitHub Pages** – push the folder to a repository → *Settings → Pages*
* **Cloudflare Pages / Vercel** – import the folder

### Install on your phone

* **iPhone / iPad (Safari):** Share button → **Add to Home Screen**
* **Android (Chrome):** menu ⋮ → **Install app** / **Add to Home screen**
* **Desktop Chrome / Edge:** install icon in the address bar

> iPhone tip: if you hear no sound, switch off the silent (ring) switch and turn the volume up.

## Files

|File|What it is|
|-|-|
|`index.html`|The whole app (code + artwork embedded in one file)|
|`manifest.webmanifest`|PWA info: name, colours, icons|
|`sw.js`|Service worker – makes it work offline|
|`favicon.ico`, `icons/`|Favicon, phone/home-screen icons (including a maskable one for Android and the Apple touch icon)|

When you change anything, increase `VERSION` in `sw.js` so phones download the new version.

