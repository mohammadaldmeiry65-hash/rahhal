# Rahhal | رحّال

**Travel the map of Palestine.** A bilingual (Arabic and English) map game and interactive story for children. Walk with Rahhal between 24 cities of historic Palestine, find them on the map, and see real photos and films from 1897 to 1946.

**لعبة خريطة وقصة رقمية تفاعلية للأطفال.** سافر مع رحّال بين ٢٤ مدينة من مدن فلسطين التاريخية، واعثر عليها على الخريطة، وشاهد صوراً وأفلاماً حقيقية من ١٨٩٧ إلى ١٩٤٦.

🌐 **Live:** [rahhal-palestine.netlify.app](https://rahhal-palestine.netlify.app)

<!-- Add a screenshot or GIF here, e.g. ![Rahhal walking the map](docs/screenshot.png) -->

---

## Features

- **Scroll-driven opening film.** As you scroll, an AI-made scene of Rahhal under an olive tree plays frame by frame, with animated captions.
- **Interactive SVG map** of historic Palestine, with zoom, pan, rivers, lakes and roads.
- **Rahhal walks the roads** from city to city as an animated sprite, leaving a stitched trail and counting the kilometres.
- **Three game modes:**
  - **Explore:** tap a city to hear its name, read a short fact and see a historical photo.
  - **Find the city:** timed rounds with stars.
  - **North to South:** put cities in the right order.
- **24 city cards** with real public-domain photos and one old map (1898–1946), filterable by north, middle and south.
- **Two films from 1897** by the Lumière company: Jaffa Gate and a train leaving Jerusalem.
- **Arabic and English** with full right-to-left layout and a language switch.
- **Voice:** each city name is spoken in both languages (48 clips).
- **Installable and offline:** a Progressive Web App with a service worker, so it works without internet after the first visit.
- **Accessible:** keyboard support, screen-reader labels, a skip link, and a static version for users who prefer reduced motion.
- **Child-safe and private:** a strict Content Security Policy, no trackers, and no outside requests. Ad spaces exist but stay off unless a publisher ID is added, and are set to child-directed (no personalised ads).

## Built with

No frameworks and no build step: plain **HTML, CSS and JavaScript**.

| Part | How |
|---|---|
| Map | Inline SVG drawn from [Natural Earth](https://www.naturalearthdata.com/) shapes, with custom zoom and pan |
| Walking route | Road graph between cities, with distances from the haversine formula |
| Opening film | Video frames drawn to a `<canvas>` and synced to scroll position, with `requestAnimationFrame` and `IntersectionObserver` |
| Character | Sprite-sheet animation (`rahhal-walk.webp`) |
| Sound | Pre-recorded MP3 clips, with the Web Speech API as a fallback, plus Web Audio tones |
| Offline | Service worker (`sw.js`) and web app manifest |
| Hosting | Netlify (`_headers`); an Apache `.htaccess` is included too |

## How it was made: AI-assisted production

Rahhal was made by one person working with AI tools. It is also the case study of my master's thesis in Digital Media and Communication at Al-Quds University, which documents the production stages and the roles of the human and the AI.

| Tool | Used for |
|---|---|
| **Claude** (Anthropic) | Writing and debugging the code, the content, and the prompts for the media tools |
| **Higgsfield** | Rahhal's character images and the opening video |
| **ElevenLabs** (via Higgsfield) | The Arabic and English voice clips for city names |

I directed the project: the idea, the audience, the design decisions, the testing and the final choices.

**What is AI-made and what is real:**
- Rahhal is a made-up character. His pictures and animations were made with AI.
- All the old photos, the old map and the films are real historical material in the public domain.

## Project structure

```
rahhal/
├── index.html              Page structure and styles
├── privacy.html            Privacy and ads policy
├── manifest.webmanifest    App install settings
├── sw.js                   Service worker (offline cache)
├── _headers / .htaccess    Security and cache headers for hosting
└── assets/
    ├── app.js              Game logic, map, hero animation, language and sound
    ├── map-data.js         Map shapes, cities, facts and photo credits
    ├── ads.js              Child-safe ad slots (off by default)
    ├── cities/             24 historical city photos
    ├── films/              Two 1897 Lumière films
    ├── hero-frames/        Opening film frames (landscape and portrait)
    ├── voice/ar, voice/en  Spoken city names
    ├── fonts/              Self-hosted fonts (Montserrat, Reem Kufi, Tajawal, Space Mono)
    └── icons/              App icons
```

## Run it locally

It's a static site, but the service worker needs a local server (opening `index.html` directly won't work fully).

```bash
cd rahhal
python -m http.server 8080
```

Then open <http://localhost:8080>.

**After changing any file,** bump `VERSION` in `sw.js` so installed copies download the new version.

## Credits and sources

- **Photos:** Library of Congress, Matson Collection and American Colony Photo Dept., through Wikimedia Commons. Public domain.
- **Films:** Lumière company, 1897, through Wikimedia Commons. Public domain.
- **Map shapes:** Natural Earth. Public domain.
- **Character, opening scene and voices:** made with AI tools (Higgsfield, ElevenLabs).
- **Fonts:** Montserrat, Reem Kufi, Tajawal and Space Mono (SIL Open Font License).

## Author

**Mohammad Aldmeiry**: Digital Media Researcher and Developer, MA candidate at Al-Quds University.
<!-- Add your LinkedIn link here -->

## License

<!-- Choose a license for the code, e.g. MIT. The historical photos and films are public domain; the Rahhal character and AI-made media are yours to license separately. -->
