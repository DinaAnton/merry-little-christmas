# ❄️ Frostglow — a cozy idle Christmas village

A small, relaxing idle game about building a snowy Christmas village and filling it with
little creatures. Light up the cottages, feed the reindeer, unwrap gift boxes, ring the
chapel bell and watch the snow fall. It is an installable **PWA**: it works offline and can
be added to a phone's home screen like a normal app.

> \*\*Made with vibe coding.\*\* This game was created together with an AI assistant
> (Claude by Anthropic) through plain-language conversation — the author described what
> they wanted, tested the result and kept asking for tweaks, and the AI wrote and tested
> the code. The artwork and the creature sounds were supplied by the author.



Part of the *Merry Little Christmas* project.



## Features

* **Village building:** buildings and decorations start dark and unlit — tap one 5 times to
string lights on it and double its income.
* **Creatures:** reindeer, bunnies, foxes, bears, a robin, a puppy, a kitten and more start
as babies. Tap the snow to drop a cookie; they walk over and eat it. Five cookies make an
adult (double income). Cookies are the *only* way creatures grow.
* **Tap reactions:** tap a creature and it answers (woof, meow, chirp, giggle …). Tap
buildings and things happen — a letter pops out of Santa's mailbox, the pond splashes,
snow tumbles from a pine, the bakery serves treats, the Christmas tree sheds sparkles and
now and then drops a present.
* **Gift boxes:** spend stars on a mystery gift box for a random unlocked item
(70 % common / 25 % rare / 5 % legendary), or buy a specific unlocked item from the
Collection tab.
* **Real-time sky:** night, dawn/dusk and day follow your device clock, with a travelling sun
and moon, drifting clouds and twinkling stars.
* **Snow toggle:** a button in the top bar stops and restarts the snowfall.
* **Walking animation:** creatures have moving legs, small animals hop, and the kids on
the sled glide through the snow.
* **Bonuses:** the big twinkling star in the sky gives bonus stars (3 hour cooldown) and
Santa flies over every 45–90 minutes.
* **Sound:** music-box Christmas carols, sleigh bells, a chapel bell, Santa's "ho ho ho" —
each with its own on/off toggle. Carols and effects are synthesized in the browser
(WebAudio); the puppy and kitten voices are small recorded samples in `audio/`
(made with ElevenLabs sound effects).
* Progress is saved automatically in the browser.

## Play locally

No build step and no libraries — just static files. A service worker needs `http://`
(not `file://`), so use any static server:

&#x20;   python3 -m http.server 8000      # then open http://localhost:8000


## Publish / install as an app

1. Upload the whole folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare
Pages …). It must be served over **HTTPS**.
2. Open the site on a phone and choose **Add to Home Screen** (Safari: Share → Add to Home
Screen; Chrome/Android: menu → Install app).

## Folder contents

|Path|What it is|
|-|-|
|`index.html`|The whole game (HTML, CSS and JavaScript in one file)|
|`manifest.json`|PWA manifest (name, colours, home-screen icons)|
|`sw.js`|Service worker — offline support and updates|
|`art/`|Sprites, sky layers and effects (WebP)|
|`audio/`|Puppy and kitten voice samples (MP3)|
|`icons/`|Home-screen icons (`icon-\*.png`, maskable versions) and favicons|
|`favicon.ico`|Browser tab icon|

## Customising (top of the `<script>` in `index.html`)

* `GAME\_NAME`, `SAVE\_KEY` (a new key means fresh saves), `SUPPORT\_URL`.
* Economy: `BASE\_COIN\_RATE`, `SELL\_VALUE`, `XP\_REWARD`, `ADD\_COST`, `PACK\_COST`,
`PACK\_ODDS`, `PELLETS\_TO\_ADULT`, `levelXPCost()`.
* Content: the `SPECIES` array (file name in `art/`, `kind` piece/critter, rarity,
unlock level, on-screen height, night glow, chimney smoke, creature speed and resting
spots). `SIZE\_BOOST` scales every sprite at once.

### Adding a new item

1. Put a transparent `art/<id>.webp` in the folder (creatures should face right).
2. Add one line to `SPECIES`.
3. Add the file to `PRECACHE\_FILES` in `sw.js` and bump `CACHE\_NAME`.

### Releasing an update

Bump `CACHE\_NAME` in `sw.js` on **every** release and make sure each file is listed in
`PRECACHE\_FILES` (installation fails if a listed file is missing on the host).
The page itself is network-first, so players get the newest version whenever they are online.
Saves live in the browser's local storage, so changing the web address starts a fresh save.

## Credits

* Concept, artwork, sound samples and testing: Me, Myself and I.
* Code: written with Claude (Anthropic) via vibe coding.
* Carols: traditional public-domain melodies (Silent Night, Jingle Bells,
We Wish You a Merry Christmas), arranged as a music box.
* Fonts: Mountains of Christmas, Quicksand and Nunito (Google Fonts, SIL Open Font License).

