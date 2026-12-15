(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const smoothstep = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
};
function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/* =================== words =================== */
const T = {
  en: {
    skip: 'Skip to the game', navPlay: 'Play', navCities: 'Cities', navFilms: 'Old films', navParents: 'Parents',
    sound: 'Sound on or off', scroll: 'Scroll down',
    band1: 'Every city has a story.', band2: 'Rahhal knows every road.', band3: 'Ready to travel with him?',
    band3sub: '24 cities are waiting on the map.', cta: 'Start the journey',
    hsTitle: 'Travel Palestine with Rahhal', hsSub: '24 cities. One map. Can you find them all?',
    gameKicker: 'The map game', gameTitle: 'Walk the map with Rahhal', gameLede: 'Tap a city and Rahhal walks there. Then test yourself.',
    modeExplore: 'Explore', modeFind: 'Find the city', modeOrder: 'North to South',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', wholeMap: 'Whole map', cityView: 'Cities',
    exploreP: 'Tap any city on the map.', exploreS: 'Rahhal is in {city}. Where should he go?',
    walking: 'Rahhal is walking to {city}...', arrived: 'Welcome to {city}!',
    findP: 'Where is {city}?', findS: 'Tap the right dot on the map. The names are hidden!',
    hint: 'Hint: it is in the {region}.', hint2: 'Look for the glowing dot.', wrongC: 'That is {city}. Try again!',
    rightC: 'Yes! You found {city}!', reveal: 'Here it is. Rahhal will show you.',
    next: 'Next city', round: 'City {n} of {total}', start: 'Start', findIntro: 'Find 10 cities on the map with no names. Each city gives up to 3 stars.',
    doneT: 'Journey complete!', doneP: 'You won {s} of {max} stars in {time}.', best: 'Your best: {s} stars', again: 'Play again',
    orderP: 'Tap these cities from north to south.', orderS: 'North is the top of the map.',
    orderWrong: 'Not yet. Which one is higher up on the map?', orderDone: 'Perfect order! Watch Rahhal walk your route.',
    orderDoneOk: 'All in order! Watch Rahhal walk your route.',
    orderDoneStars: 'You earned {s} stars!', orderDoneStars1: 'You earned 1 star!', orderDoneStars2: 'You earned 2 stars!', orderNew: 'New cities',
    walked: 'Rahhal walked about {km} km', walkedNone: 'Rahhal is ready to walk',
    hear: 'Hear the name', photo: 'Photo', publicDomain: 'public domain',
    north: 'North', center: 'Middle', south: 'South', fAll: 'All',
    regionWord: { north: 'north', center: 'middle', south: 'south' },
    howKicker: 'Three steps', howTitle: 'How to play',
    how1t: 'Tap a city', how1p: 'Pick any dot on the map. Rahhal tells you its name.',
    how2t: 'Walk the road', how2p: 'Rahhal walks the roads between cities and leaves a stitched trail behind him.',
    how3t: 'Win stars', how3p: 'Find cities fast and put them in order to fill your star bag.',
    citiesKicker: 'Real pictures', citiesTitle: '24 cities, 24 stories', citiesLede: 'Every picture here is real: 23 old photos and one old map, made between 1898 and 1946.',
    visit: 'Visit with Rahhal',
    filmsKicker: 'Moving pictures', filmsTitle: 'Palestine on film, 1897', filmsLede: 'Some of the first moving pictures ever made, filmed by the team of the Lumière brothers.',
    film1: 'Jaffa Gate, Jerusalem', film1p: 'April 1897. Public domain.', film2: 'Leaving Jerusalem by train', film2p: '1897. Public domain.',
    film3: 'Jaffa Gate, from the east', film3p: '1897. Public domain.', playFilm: 'Play film',
    parentsKicker: 'Grown-ups', parentsTitle: 'For parents and teachers',
    learn1: 'Children learn where 24 cities are and which roads connect them.',
    learn2: 'They practice north, middle and south, and how to read a map.',
    learn3: 'Every city has a short true fact and a real historical photo or map.',
    learn4: 'It works in Arabic and English, on phones, tablets and computers.',
    mapNoteT: 'About this map',
    mapNoteP: 'The map shows historic Palestine, the land between the Mediterranean Sea and the Jordan River, with the borders of the British Mandate period (1920 to 1948). Roads are drawn simply, to help children see which cities are neighbors.',
    sourcesT: 'Sources',
    src1: 'Photos: Library of Congress, Matson Collection and American Colony Photo Dept., through Wikimedia Commons. Public domain.',
    src2: 'Films: Lumière company, 1897, through Wikimedia Commons. Public domain.',
    src3: 'Map shapes: Natural Earth. Public domain.',
    src4: 'Rahhal and the olive tree scene: made with AI image and video tools (Higgsfield).',
    foot1: 'Rahhal is a made-up character. His pictures and animations were made with AI. All the old photos, the old map and the films are real, and in the public domain.',
    foot2: 'Photo credits are under each picture. Tap a credit to see the original on Wikimedia Commons.',
    footCta: 'Play again', maker: 'Developed and created by Mohammad Aldmeiry',
    install: 'Add Rahhal to my phone', installShort: 'Install', iosTip: 'To install: tap the Share button, then "Add to Home Screen".',
    adLabel: 'Advertisement', privacyLink: 'Privacy and ads',
    geo: { sea: 'Mediterranean Sea', dead: 'Dead Sea', tib: 'Lake Tiberias', jordan: 'Jordan River', naqab: 'Naqab Desert', aqaba: 'Gulf of Aqaba' },
    N: 'N', langBtn: 'عربي'
  },
  ar: {
    skip: 'انتقل إلى اللعبة', navPlay: 'العب', navCities: 'المدن', navFilms: 'أفلام قديمة', navParents: 'للأهل',
    sound: 'تشغيل الصوت أو إيقافه', scroll: 'انزل للأسفل',
    band1: 'لكل مدينة حكاية.', band2: 'رحّال يعرف كل الطرق.', band3: 'جاهز للرحلة معه؟',
    band3sub: '٢٤ مدينة تنتظرك على الخريطة.', cta: 'ابدأ الرحلة',
    hsTitle: 'سافر في فلسطين مع رحّال', hsSub: '٢٤ مدينة. خريطة واحدة. هل تجدها كلها؟',
    gameKicker: 'لعبة الخريطة', gameTitle: 'امشِ على الخريطة مع رحّال', gameLede: 'اضغط على مدينة ويمشي رحّال إليها. ثم اختبر نفسك.',
    modeExplore: 'استكشف', modeFind: 'جد المدينة', modeOrder: 'من الشمال إلى الجنوب',
    zoomIn: 'تكبير', zoomOut: 'تصغير', wholeMap: 'كل الخريطة', cityView: 'المدن',
    exploreP: 'اضغط على أي مدينة في الخريطة.', exploreS: 'رحّال في {city}. إلى أين يذهب؟',
    walking: 'رحّال يمشي إلى {city}...', arrived: 'أهلاً بك في {city}!',
    findP: 'أين تقع {city}؟', findS: 'اضغط على النقطة الصحيحة. الأسماء مخفية!',
    hint: 'تلميح: إنها في {region}.', hint2: 'ابحث عن النقطة المضيئة.', wrongC: 'هذه {city}. حاول مرة أخرى!',
    rightC: 'أحسنت! وجدت {city}!', reveal: 'ها هي. رحّال سيدلّك عليها.',
    next: 'المدينة التالية', round: 'المدينة {n} من {total}', start: 'ابدأ', findIntro: 'جد ١٠ مدن على خريطة بلا أسماء. كل مدينة تعطيك حتى ٣ نجوم.',
    doneT: 'انتهت الرحلة!', doneP: 'ربحت {s} من {max} نجمة في {time}.', best: 'أفضل نتيجة لك: {s} نجمة', again: 'العب مرة أخرى',
    orderP: 'اضغط على هذه المدن من الشمال إلى الجنوب.', orderS: 'الشمال في أعلى الخريطة.',
    orderWrong: 'ليس بعد. أيّها أعلى في الخريطة؟', orderDone: 'ترتيب رائع! شاهد رحّال يمشي في طريقك.',
    orderDoneOk: 'أحسنت، رتّبتها كلها! شاهد رحّال يمشي في طريقك.',
    orderDoneStars: 'ربحت {s} نجوم!', orderDoneStars1: 'ربحت نجمة واحدة!', orderDoneStars2: 'ربحت نجمتين!', orderNew: 'مدن جديدة',
    walked: 'مشى رحّال نحو {km} كم', walkedNone: 'رحّال جاهز للمشي',
    hear: 'استمع إلى الاسم', photo: 'صورة', publicDomain: 'ملكية عامة',
    north: 'الشمال', center: 'الوسط', south: 'الجنوب', fAll: 'الكل',
    regionWord: { north: 'الشمال', center: 'الوسط', south: 'الجنوب' },
    howKicker: 'ثلاث خطوات', howTitle: 'كيف تلعب',
    how1t: 'اضغط على مدينة', how1p: 'اختر أي نقطة على الخريطة، ورحّال يخبرك باسمها.',
    how2t: 'امشِ في الطريق', how2p: 'يمشي رحّال في الطرق بين المدن ويترك خلفه أثراً مطرّزاً.',
    how3t: 'اربح النجوم', how3p: 'جد المدن بسرعة ورتّبها لتملأ كيس نجومك.',
    citiesKicker: 'صور حقيقية', citiesTitle: '٢٤ مدينة، ٢٤ حكاية', citiesLede: 'كل صورة هنا حقيقية: ٢٣ صورة فوتوغرافية قديمة وخريطة واحدة، صُنعت بين سنة ١٨٩٨ وسنة ١٩٤٦.',
    visit: 'زُرها مع رحّال',
    filmsKicker: 'صور متحركة', filmsTitle: 'فلسطين في السينما، ١٨٩٧', filmsLede: 'من أوائل الأفلام في التاريخ، صوّرها فريق الأخوين لوميير.',
    film1: 'باب الخليل، القدس', film1p: 'نيسان ١٨٩٧. ملكية عامة.', film2: 'مغادرة القدس بالقطار', film2p: '١٨٩٧. ملكية عامة.',
    film3: 'باب الخليل من الشرق', film3p: '١٨٩٧. ملكية عامة.', playFilm: 'شغّل الفيلم',
    parentsKicker: 'للكبار', parentsTitle: 'للأهل والمعلمين',
    learn1: 'يتعلم الأطفال مواقع ٢٤ مدينة والطرق التي تصل بينها.',
    learn2: 'يتدربون على الشمال والوسط والجنوب، وعلى قراءة الخريطة.',
    learn3: 'لكل مدينة معلومة صحيحة قصيرة وصورة أو خريطة تاريخية حقيقية.',
    learn4: 'تعمل بالعربية والإنجليزية، على الهواتف والأجهزة اللوحية والحواسيب.',
    mapNoteT: 'عن هذه الخريطة',
    mapNoteP: 'تُظهر الخريطة فلسطين التاريخية، الأرض بين البحر الأبيض المتوسط ونهر الأردن، بحدود فترة الانتداب البريطاني (١٩٢٠ إلى ١٩٤٨). رُسمت الطرق ببساطة لتساعد الأطفال على معرفة المدن المتجاورة.',
    sourcesT: 'المصادر',
    src1: 'الصور: مكتبة الكونغرس، مجموعة ماتسون وقسم التصوير في المستعمرة الأمريكية، عبر ويكيميديا كومنز. ملكية عامة.',
    src2: 'الأفلام: شركة لوميير، ١٨٩٧، عبر ويكيميديا كومنز. ملكية عامة.',
    src3: 'أشكال الخريطة: Natural Earth. ملكية عامة.',
    src4: 'رحّال ومشهد شجرة الزيتون: صُنعا بأدوات الصور والفيديو بالذكاء الاصطناعي (Higgsfield).',
    foot1: 'رحّال شخصية خيالية، وصوره وحركاته صُنعت بالذكاء الاصطناعي. أما الصور والخريطة والأفلام القديمة فكلها حقيقية وملكية عامة.',
    foot2: 'اسم مصدر كل صورة مكتوب تحتها. اضغط عليه لترى الأصل في ويكيميديا كومنز.',
    footCta: 'العب مرة أخرى', maker: 'تطوير وإنشاء: محمد الدميري',
    install: 'أضف رحّال إلى هاتفي', installShort: 'تثبيت', iosTip: 'للتثبيت: اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».',
    adLabel: 'إعلان', privacyLink: 'الخصوصية والإعلانات',
    geo: { sea: 'البحر الأبيض المتوسط', dead: 'البحر الميت', tib: 'بحيرة طبريا', jordan: 'نهر الأردن', naqab: 'صحراء النقب', aqaba: 'خليج العقبة' },
    N: 'ش', langBtn: 'English'
  }
};
// only ever accept the two known values from storage
const savedLang = store.get('rahhal-lang');
let lang = savedLang === 'ar' || savedLang === 'en' ? savedLang : ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en');
// escape text before it goes into innerHTML, so data can never become markup
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const safeUrl = u => (/^https:\/\/commons\.wikimedia\.org\//.test(u) ? u : '#');
const t = (k, vars = {}) => String(T[lang][k] ?? T.en[k] ?? k).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? '');
const num = n => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n);
const M = window.MAP;
const CITY = Object.fromEntries(M.cities.map(c => [c.id, c]));
const cname = c => (lang === 'ar' ? c.ar : c.en);
const BY_AR = {
  'Matson Collection': 'مجموعة ماتسون', 'Matson Photo Service': 'خدمة ماتسون للتصوير',
  'American Colony Photo Dept.': 'قسم التصوير في المستعمرة الأمريكية',
  'British Mandate Government': 'حكومة الانتداب البريطاني', 'Mandate Department of Antiquities': 'دائرة الآثار في عهد الانتداب'
};
const credit = c => esc(`${lang === 'ar' ? c.capAr : c.capEn}. ${t('photo')}: ${lang === 'ar' ? (BY_AR[c.by] || c.by) : c.by}, ${t('publicDomain')}`);
const fmtTime = s => { const m = Math.floor(s / 60), r = s % 60; return num(m) + ':' + (r < 10 ? num(0) : '') + num(r); };

/* =================== sound =================== */
let soundOn = store.get('rahhal-sound') !== 'off';
let actx = null;
function tone(notes, dur = 0.12, type = 'triangle', gap = 0.09) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const now = actx.currentTime;
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now + i * gap);
      g.gain.exponentialRampToValueAtTime(0.18, now + i * gap + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * gap + dur);
      o.connect(g).connect(actx.destination);
      o.start(now + i * gap); o.stop(now + i * gap + dur + 0.05);
    });
  } catch (e) { /* audio not available */ }
}
const sfx = {
  good: () => tone([660, 880, 1175], 0.16),
  bad: () => tone([260, 200], 0.18, 'sine', 0.12),
  win: () => tone([523, 659, 784, 1046, 1318], 0.22, 'triangle', 0.11),
  tap: () => tone([520], 0.06, 'sine')
};
let voices = [];
const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.addEventListener?.('voiceschanged', loadVoices); }
function canSpeak(l) { return 'speechSynthesis' in window && voices.some(v => v.lang.toLowerCase().startsWith(l)); }
// City names are real recordings in both languages, so they sound the same on every device.
// The device's own voice is only a fallback if a recording fails to load.
const voiceClips = {};
let clipPlaying = null;
function speak(c) {
  if (!soundOn || !c) return;
  try {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (clipPlaying) { clipPlaying.pause(); clipPlaying.currentTime = 0; }
    const key = lang + '/' + c.id;
    let a = voiceClips[key];
    if (!a) {
      a = voiceClips[key] = new Audio(`assets/voice/${lang}/${c.id}.mp3`);
      a.addEventListener('error', () => { a.failed = true; }, { once: true });
    }
    if (!a.failed) {
      clipPlaying = a;
      a.play().catch(err => { if (a.failed || err.name === 'NotSupportedError') speakDevice(c); });
      return;
    }
  } catch (e) { /* fall back to the device voice */ }
  speakDevice(c);
}
function speakDevice(c) {
  const l = canSpeak(lang) ? lang : (canSpeak('en') ? 'en' : null);
  if (!l) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(l === 'ar' ? c.ar : c.en);
    u.voice = voices.find(v => v.lang.toLowerCase().startsWith(l)) || null;
    u.lang = l === 'ar' ? 'ar-SA' : 'en-US'; u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch (e) { /* speech not available */ }
}
const soundBtn = $('#soundBtn');
function applySound() { soundBtn.setAttribute('aria-pressed', String(soundOn)); soundBtn.classList.toggle('sound-off', !soundOn); }
soundBtn.addEventListener('click', () => { soundOn = !soundOn; store.set('rahhal-sound', soundOn ? 'on' : 'off'); applySound(); if (soundOn) sfx.tap(); });
applySound();

/* =================== hero scroll journey =================== */
const hero = $('.hero'), stage = $('#stage'), video = $('#heroVideo');
const ring = $('.ring'), posterLayer = $('.poster');
const bands = $$('.band').map(el => ({
  el, a: +el.dataset.a, b: +el.dataset.b, ramp: +el.dataset.ramp || 0, key: el.dataset.key,
  first: +el.dataset.a === 0, last: +el.dataset.b === 1, op: -1, k: -1
}));
const VIDEO_URL = 'assets/hero-scrub.mp4', VIDEO_BYTES = 7860699;

// Touch devices (phones, tablets) get the journey as still frames drawn on a canvas instead of a seeking video:
// phone video decoders seek slowly, and some draw green and purple blocks while scrubbing.
// 73 frames (12 per second of the film): a centre-cropped portrait set and a full-width landscape set.
const FRAMES = matchMedia('(pointer: coarse)').matches || matchMedia('(hover: none)').matches ||
  (navigator.userAgentData && navigator.userAgentData.mobile === true) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);   // iPads that present themselves as a Mac
const FRAME_N = 73;
const FRAME_SET = matchMedia('(orientation: portrait)').matches ? 'p' : 'l';
const canvas = $('#heroCanvas'), frames = [];
let lastFrame = -1, framesReady = false;
function sizeCanvas() {
  const d = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(stage.clientWidth * d), h = Math.round(stage.clientHeight * d);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; lastFrame = -1; }
}
function drawFrame(p) {
  if (!framesReady) return;
  const i = Math.round(clamp(p, 0, 1) * (FRAME_N - 1));
  const img = frames[i];
  if (i === lastFrame || !img || !img.naturalWidth) return;   // a missing frame keeps the last one on screen
  lastFrame = i;
  const cw = canvas.width, ch = canvas.height, s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const w = img.naturalWidth * s, h = img.naturalHeight * s;
  canvas.getContext('2d').drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
}
function loadFrames() {
  return new Promise((resolve, reject) => {
    let ok = 0, bad = 0;
    const settle = () => {
      if (ok + bad < FRAME_N) return;
      if (bad > FRAME_N / 4) { reject(new Error('frames')); return; }
      framesReady = true; sizeCanvas(); drawFrame(heroProgress());
      stage.classList.add('video-ready'); resolve();
    };
    for (let i = 0; i < FRAME_N; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => { ok++; ring.style.setProperty('--ld', Math.round(126 * (1 - ok / FRAME_N))); settle(); };
      img.onerror = () => { bad++; settle(); };
      img.src = `assets/hero-frames/${FRAME_SET}/${String(i).padStart(3, '0')}.webp`;
      frames[i] = img;
    }
  });
}
if (FRAMES) { video.hidden = true; canvas.hidden = false; }

function splitWords(text, seed) {
  const r = rng(seed);
  const words = text.split(' ');
  return words.map((w, i) => {
    const th = (i / Math.max(1, words.length)) * 0.5 + r() * 0.06;
    const jr = ((r() - 0.5) * 10).toFixed(1);
    return `<span class="w" style="--th:${th.toFixed(3)};--jr:${jr}deg">${w}${i < words.length - 1 ? ' ' : ''}</span>`;
  }).join('');
}
function buildBands() {
  bands.forEach((b, i) => {
    const h = $('h2', b.el), text = esc(t(b.key));
    if (b.el.classList.contains('fx-blur')) {
      h.innerHTML = `<span class="sr">${text}</span><span class="stack" aria-hidden="true"><span class="soft">${text}</span><span class="sharp">${text}</span></span>`;
    } else {
      h.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">${splitWords(text, 7 + i * 31)}</span>`;
    }
    b.op = -1; b.k = -1;
  });
}
function heroProgress() {
  const r = hero.getBoundingClientRect();
  return clamp(-r.top / (hero.offsetHeight - innerHeight), 0, 1);
}
let loadK = 0, loadStart = 0;
function updateCaptions(p) {
  for (const b of bands) {
    const f = 0.035;   // about 30vh of fade at each edge on this 300vh scroll range
    let op = (b.first ? 1 : smoothstep(p, b.a, b.a + f)) * (b.last ? 1 : 1 - smoothstep(p, b.b - f, b.b));
    if (p < b.a || p > b.b) op = (b.first && p <= b.a) || (b.last && p >= b.b) ? 1 : 0;
    let k = clamp((p - b.a) / (b.ramp || Math.min(0.025, (b.b - b.a) * 0.35)), 0, 1);
    if (b.first) k = Math.max(k, loadK);
    op = Math.round(op * 1000) / 1000;
    if (op !== b.op) { b.el.style.opacity = op; b.op = op; b.el.classList.toggle('live', op > 0.6); }
    if (Math.abs(k - b.k) > 0.008 || (k === 1 && b.k !== 1) || (k === 0 && b.k !== 0)) { b.el.style.setProperty('--k', k.toFixed(3)); b.k = k; }
  }
}
function loadRamp(now) {
  if (!loadStart) loadStart = now;
  const x = clamp((now - loadStart) / 1100, 0, 1);
  loadK = 1 - Math.pow(1 - x, 3);
  updateCaptions(shown);
  if (x < 1) requestAnimationFrame(loadRamp);
}

let seekBusy = false, pendingTime = null;
function requestSeek(tm) {
  if (!video.duration) return;
  if (seekBusy) { pendingTime = tm; return; }
  seekBusy = true;
  video.currentTime = tm;
}
video.addEventListener('seeked', () => {
  seekBusy = false;
  if (pendingTime !== null) { const tm = pendingTime; pendingTime = null; requestSeek(tm); }
});
video.addEventListener('error', () => { seekBusy = false; pendingTime = null; failVideo(); });

let target = 0, shown = 0, rafId = null, lastTick = 0, heroOnScreen = true;
function tick(now) {
  const dt = Math.min(100, now - (lastTick || now));
  lastTick = now;
  shown += (target - shown) * (1 - Math.pow(1 - 0.14, dt / 16.667));
  if (Math.abs(target - shown) < 0.0005) { shown = target; rafId = null; lastTick = 0; }
  else rafId = requestAnimationFrame(tick);
  if (FRAMES) drawFrame(shown);
  else if (video.duration) requestSeek(shown * (video.duration - 0.04));
  updateCaptions(shown);
}
function onScroll() {
  target = heroProgress();
  if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
}
new IntersectionObserver(es => { heroOnScreen = es[0].isIntersecting; if (heroOnScreen) onScroll(); }).observe(hero);

async function loadHeroBlob() {
  const ctrl = new AbortController();
  let watchdog = setTimeout(() => ctrl.abort(), 20000);
  const res = await fetch(VIDEO_URL, { priority: 'low', signal: ctrl.signal });
  if (!res.ok || !res.body) throw new Error('video ' + res.status);
  const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
  const reader = res.body.getReader();
  const chunks = []; let got = 0, lastRing = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    clearTimeout(watchdog); watchdog = setTimeout(() => ctrl.abort(), 20000);
    chunks.push(value); got += value.length;
    const frac = Math.min(1, got / total), now = performance.now();
    if (now - lastRing > 100 || frac === 1) { lastRing = now; ring.style.setProperty('--ld', Math.round(126 * (1 - frac))); }
  }
  clearTimeout(watchdog);
  ring.style.setProperty('--ld', 0);
  video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
  video.load();
  video.addEventListener('canplay', () => {
    requestSeek(heroProgress() * (video.duration - 0.04));
    stage.classList.add('video-ready');
  }, { once: true });
}
function failVideo() { stage.classList.add('video-failed'); }
let heroInit = false;
function initHeroOnce() {
  if (heroInit) return; heroInit = true;
  posterLayer.style.backgroundImage = "url('assets/hero-poster.jpg')";
  let started = false;
  const saveData = navigator.connection && navigator.connection.saveData;   // phone asked to save data: keep the still picture, captions still move
  const startBlob = () => { if (started) return; started = true; if (saveData) { failVideo(); return; } (FRAMES ? loadFrames() : loadHeroBlob()).catch(failVideo); };
  if (FRAMES) addEventListener('resize', () => { if (framesReady) { sizeCanvas(); drawFrame(shown); } }, { passive: true });
  const img = new Image(); img.onload = startBlob; img.onerror = startBlob; img.src = 'assets/hero-poster.jpg';
  setTimeout(startBlob, 4000);
  requestAnimationFrame(loadRamp);
}
// the scroll journey runs on every screen size; only people who asked for less motion get the still hero
const GATES = ['(prefers-reduced-motion: reduce)'];
let scrubOn = false;
function enableScrub() {
  if (scrubOn) return; scrubOn = true;
  initHeroOnce();
  addEventListener('scroll', onScroll, { passive: true });
  bands.forEach(b => { b.op = -1; b.k = -1; });
  unpinFinalStates();
  updateCaptions(heroProgress());
  onScroll();
}
function disableScrub() {
  if (!scrubOn) return; scrubOn = false;
  removeEventListener('scroll', onScroll);
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
}
function applyHeroMode() { if (GATES.some(q => matchMedia(q).matches)) disableScrub(); else enableScrub(); }
const MQLS = GATES.map(q => matchMedia(q));
MQLS.forEach(m => m.addEventListener('change', applyHeroMode));

/* reduced motion pins: entrances shown, walking becomes instant */
function pinToFinalStates() { $$('[data-reveal]').forEach(el => el.classList.add('in', 'settled')); }
function unpinFinalStates() { /* entrances stay revealed once seen; walking reads RM live */ }
RM.addEventListener('change', e => { if (e.matches) pinToFinalStates(); else applyHeroMode(); });

/* =================== map =================== */
const svg = $('#map'), mapbox = $('#mapbox');
const P = M.proj;
const proj = (lon, lat) => [(lon - P.lon0) * P.c * P.k, (P.lat1 - lat) * P.k];
$('#land').setAttribute('d', M.land);
$('#landclipPath').setAttribute('d', M.land);
$('#neigh').setAttribute('d', M.neighbours);
$('#lakes').setAttribute('d', M.lakes);
$('#rivers').setAttribute('d', M.rivers);
const yN = proj(0, 32.38)[1], yS = proj(0, 31.765)[1];
const REG = { north: [0, yN], center: [yN, yS], south: [yS, M.height] };
$$('.region').forEach(r => { const [a, b] = REG[r.dataset.region]; r.setAttribute('y', a); r.setAttribute('height', b - a); });

// views
const xs = M.cities.map(c => c.x), ys = M.cities.map(c => c.y);
const CB = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
// fit a box (map units) into the map window, keeping margins in screen px for labels and buttons
function fit(box, m) {
  const W = mapbox.clientWidth || 600, H = mapbox.clientHeight || 700;
  // on a very small window the margins can eat all the space; keep at least a third of it so the scale stays positive
  const s = Math.min(Math.max(W - m.l - m.r, W / 3) / box.w, Math.max(H - m.t - m.b, H / 3) / box.h);
  const w = W / s, h = H / s;
  const cx = box.x + box.w / 2 + ((m.l - m.r) / 2) / s * -1, cy = box.y + box.h / 2 + ((m.t - m.b) / 2) / s * -1;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}
const narrow = () => mapbox.clientWidth < 560;
const fitCities = () => fit(CB, narrow() ? { l: 100, r: 96, t: 30, b: 70 } : { l: 140, r: 110, t: 34, b: 70 });
const fitFull = () => fit({ x: 60, y: 60, w: 480, h: 1230 }, { l: 70, r: 20, t: 20, b: 20 });
let VIEW_CITIES = fitCities(), VIEW_FULL = fitFull();
let view = { ...VIEW_CITIES }, viewT = { ...VIEW_CITIES }, viewRaf = null, u = 1, isFull = false, userZoomed = false;
function screenScale() {
  const r = svg.getBoundingClientRect();
  return Math.min(r.width / view.w, r.height / view.h) || 1;
}
function setViewBox() {
  svg.setAttribute('viewBox', `${view.x.toFixed(2)} ${view.y.toFixed(2)} ${view.w.toFixed(2)} ${view.h.toFixed(2)}`);
  const nu = 1 / screenScale();
  if (Math.abs(nu - u) / u > 0.002) { u = nu; rescale(); }
  mapbox.classList.toggle('zoomed', view.w < VIEW_CITIES.w * 0.92);
}
function animateView() {
  if (viewRaf) return;
  let last = 0;
  const step = now => {
    const dt = Math.min(64, now - (last || now)); last = now;
    const a = RM.matches ? 1 : 1 - Math.pow(1 - 0.16, dt / 16.667);
    let done = true;
    for (const k of ['x', 'y', 'w', 'h']) {
      view[k] += (viewT[k] - view[k]) * a;
      if (Math.abs(viewT[k] - view[k]) > 0.05) done = false; else view[k] = viewT[k];
    }
    setViewBox();
    viewRaf = done ? null : requestAnimationFrame(step);
  };
  viewRaf = requestAnimationFrame(step);
}
function clampView(v) {
  const minW = 110, maxW = VIEW_FULL.w * 1.05;
  const w = clamp(v.w, minW, maxW), h = w * (v.h / v.w);
  const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
  const x = w > M.width + 120 ? M.width / 2 - w / 2 : clamp(cx - w / 2, -60, M.width + 60 - w);
  const y = h > M.height + 40 ? M.height / 2 - h / 2 : clamp(cy - h / 2, -20, M.height + 20 - h);
  return { x, y, w, h };
}
function zoomBy(f, cx, cy) {
  const c = { x: cx ?? viewT.x + viewT.w / 2, y: cy ?? viewT.y + viewT.h / 2 };
  const w = viewT.w * f, h = viewT.h * f;
  viewT = clampView({ x: c.x - (c.x - viewT.x) * f, y: c.y - (c.y - viewT.y) * f, w, h });
  animateView();
}
function setView(v) { viewT = { ...v }; animateView(); }
$('#zoomIn').addEventListener('click', () => { sfx.tap(); userZoomed = true; zoomBy(0.7); });
$('#zoomOut').addEventListener('click', () => { sfx.tap(); userZoomed = true; zoomBy(1 / 0.7); });
const viewBtn = $('#viewBtn');
viewBtn.addEventListener('click', () => { sfx.tap(); isFull = !isFull; userZoomed = false; setView(isFull ? VIEW_FULL : VIEW_CITIES); viewBtn.textContent = t(isFull ? 'cityView' : 'wholeMap'); });
let resizeT = 0;
addEventListener('resize', () => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => {
    VIEW_CITIES = fitCities(); VIEW_FULL = fitFull();
    if (!userZoomed) { viewT = { ...(isFull ? VIEW_FULL : VIEW_CITIES) }; view = { ...viewT }; }
    u = 0; setViewBox();
  }, 120);
}, { passive: true });

// roads as gentle hand-drawn curves
const roadsG = $('#roads');
const roadPaths = [];
const graph = {};
M.roads.forEach(([a, b], i) => {
  const A = CITY[a], B = CITY[b];
  const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy);
  const bend = (i % 2 ? 1 : -1) * len * 0.07;
  const cx = (A.x + B.x) / 2 - dy / len * bend, cy = (A.y + B.y) / 2 + dx / len * bend;
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', `M${A.x} ${A.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${B.x} ${B.y}`);
  p.setAttribute('class', 'road');
  roadsG.appendChild(p);
  const L = p.getTotalLength();
  const km = haversine(A, B);
  const road = { a, b, p, L, km };
  roadPaths.push(road);
  (graph[a] = graph[a] || []).push({ to: b, road, rev: false });
  (graph[b] = graph[b] || []).push({ to: a, road, rev: true });
});
function haversine(A, B) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (B.lat - A.lat) * r, dLon = (B.lon - A.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(A.lat * r) * Math.cos(B.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function route(from, to) {
  if (from === to) return [];
  const dist = { [from]: 0 }, prev = {}, seen = new Set();
  const q = [from];
  while (q.length) {
    q.sort((x, y) => dist[x] - dist[y]);
    const cur = q.shift();
    if (seen.has(cur)) continue; seen.add(cur);
    if (cur === to) break;
    for (const e of graph[cur] || []) {
      const nd = dist[cur] + e.road.L;
      if (nd < (dist[e.to] ?? Infinity)) { dist[e.to] = nd; prev[e.to] = { from: cur, e }; q.push(e.to); }
    }
  }
  const legs = []; let c = to;
  while (c !== from) { const pv = prev[c]; if (!pv) return []; legs.unshift(pv.e); c = pv.from; }
  return legs;
}

// geo labels
const GEO = [
  { k: 'sea', lon: 34.42, lat: 32.25, rot: -72, cls: '' },
  { k: 'dead', lon: 35.62, lat: 31.42, rot: 0, cls: 'land-l', anchor: 'start' },
  { k: 'tib', lon: 35.68, lat: 32.83, rot: 0, cls: 'land-l', anchor: 'start' },
  { k: 'jordan', lon: 35.62, lat: 32.2, rot: 78, cls: 'land-l' },
  { k: 'naqab', lon: 34.88, lat: 30.55, rot: 0, cls: 'land-l' },
  { k: 'aqaba', lon: 34.95, lat: 29.38, rot: 0, cls: '' }
];
const geoG = $('#geo');
const geoEls = GEO.map(g => {
  const [x, y] = proj(g.lon, g.lat);
  const el = document.createElementNS(NS, 'text');
  el.setAttribute('class', 'geo ' + g.cls);
  el.setAttribute('text-anchor', g.anchor || 'middle');
  geoG.appendChild(el);
  return { g, el, x, y };
});

// cities
const LBL = {
  akka: ['L', 0], haifa: ['L', 0], safad: ['R', 0], tiberias: ['R', 0], nazareth: ['B', 0], baysan: ['R', 0],
  jenin: ['L', 0], tulkarm: ['R', -2], nablus: ['R', 0], qalqilya: ['L', 2], jaffa: ['L', 0], lydda: ['R', -6],
  ramla: ['L', 10], ramallah: ['R', 0], jericho: ['R', 0], jerusalem: ['R', -2], isdud: ['L', 0], bethlehem: ['R', 4],
  majdal: ['L', 0], hebron: ['R', 0], gaza: ['L', 0], khanyounis: ['L', 0], rafah: ['L', 4], beersheba: ['R', 0]
};
const citiesG = $('#cityDots');
const cityEls = {};
M.cities.forEach(c => {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'city'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
  g.dataset.id = c.id;
  g.innerHTML = '<circle class="hit" r="20"/><circle class="halo" r="11"/><circle class="dot" r="6"/><text class="lbl"></text>';
  const [side, dy] = LBL[c.id];
  const lbl = g.querySelector('.lbl');
  if (side === 'L') { lbl.setAttribute('x', -15); lbl.setAttribute('text-anchor', 'end'); lbl.setAttribute('y', 5 + dy); }
  else if (side === 'R') { lbl.setAttribute('x', 15); lbl.setAttribute('y', 5 + dy); }
  else { lbl.setAttribute('x', 0); lbl.setAttribute('text-anchor', 'middle'); lbl.setAttribute('y', 28); }
  citiesG.appendChild(g);
  cityEls[c.id] = g;
});
function rescale() {
  for (const c of M.cities) cityEls[c.id].setAttribute('transform', `translate(${c.x} ${c.y}) scale(${u.toFixed(4)})`);
  for (const e of geoEls) e.el.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) rotate(${e.g.rot}) scale(${u.toFixed(4)})`);
  placeRahhal();
}
function renderMapLabels() {
  for (const c of M.cities) {
    const g = cityEls[c.id];
    g.querySelector('.lbl').textContent = cname(c);
    g.setAttribute('aria-label', cname(c));
  }
  for (const e of geoEls) e.el.textContent = T[lang].geo[e.g.k];
  $('#compassN').textContent = t('N');
  viewBtn.textContent = t(isFull ? 'cityView' : 'wholeMap');
}

// pointer: pan by drag, tap a city
let drag = null;
svg.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  drag = { x: e.clientX, y: e.clientY, vx: viewT.x, vy: viewT.y, moved: false, id: e.pointerId, city: e.target.closest('.city') };
});
svg.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) > 7) {
    const zoomedIn = view.w < VIEW_CITIES.w * 0.92 || isFull;
    if (e.pointerType === 'touch' && !zoomedIn) { drag = null; return; }
    drag.moved = true; svg.classList.add('dragging');
    try { svg.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
  }
  if (drag.moved) {
    userZoomed = true;
    viewT = clampView({ x: drag.vx - dx * u, y: drag.vy - dy * u, w: viewT.w, h: viewT.h });
    view.x = viewT.x; view.y = viewT.y; setViewBox();
  }
});
const endDrag = e => {
  if (!drag) return;
  const d = drag; drag = null; svg.classList.remove('dragging');
  if (!d.moved && d.city && e.type === 'pointerup') onCityTap(d.city.dataset.id);
};
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);
svg.addEventListener('wheel', e => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  const r = svg.getBoundingClientRect(), s = screenScale();
  const ox = (r.width - view.w * s) / 2, oy = (r.height - view.h * s) / 2;
  zoomBy(e.deltaY > 0 ? 1.15 : 0.87, view.x + (e.clientX - r.left - ox) / s, view.y + (e.clientY - r.top - oy) / s);
}, { passive: false });
citiesG.addEventListener('keydown', e => {
  const g = e.target.closest('.city');
  if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onCityTap(g.dataset.id); }
});

/* =================== Rahhal =================== */
const rahhalG = $('#rahhal'), flipG = $('#rahhalFlip'), cell = $('#rahhalCell');
const SPRITE_PX = 74, IDLE = 7, FPS = 14;
const R = { at: 'jerusalem', x: CITY.jerusalem.x, y: CITY.jerusalem.y, dir: 1, frame: IDLE, walking: false, km: 0 };
const trailEl = $('#trail');
let trailPts = [];
function setFrame(f) {
  if (f === R.frame && cell.dataset.f) return;
  R.frame = f; cell.dataset.f = f;
  cell.setAttribute('viewBox', `${(f % 5) * 320} ${Math.floor(f / 5) * 320} 320 320`);
}
function placeRahhal() {
  const s = (SPRITE_PX * u) / 320;
  rahhalG.setAttribute('transform', `translate(${R.x.toFixed(1)} ${R.y.toFixed(1)}) scale(${s.toFixed(4)})`);
  flipG.setAttribute('transform', `scale(${R.dir} 1)`);
}
function drawTrail() {
  if (!trailPts.length) { trailEl.setAttribute('d', ''); return; }
  trailEl.setAttribute('d', 'M' + trailPts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'));
}
function resetTrail() { trailPts = []; drawTrail(); }
function setHere(id) {
  $$('.city.here', citiesG).forEach(g => g.classList.remove('here'));
  if (id) cityEls[id].classList.add('here');
}
function followCamera() {
  if (isFull && view.w >= VIEW_FULL.w * 0.95) return;
  const m = Math.min(viewT.w, viewT.h) * 0.18;
  if (R.x < viewT.x + m || R.x > viewT.x + viewT.w - m || R.y < viewT.y + m || R.y > viewT.y + viewT.h - m) {
    viewT = clampView({ x: R.x - viewT.w / 2, y: R.y - viewT.h / 2, w: viewT.w, h: viewT.h });
    animateView();
  }
}
let walkToken = 0;
function walkTo(id) {
  const token = ++walkToken;
  const legs = route(R.at, id);
  if (!legs.length) { R.at = id; setHere(id); return Promise.resolve(); }
  R.walking = true;
  updateWalked(CITY[id]);
  return new Promise(resolve => {
    if (RM.matches) {
      for (const e of legs) { const L = e.road.L; for (let s = 0; s <= L; s += 6) { const pt = e.road.p.getPointAtLength(e.rev ? L - s : s); trailPts.push([pt.x, pt.y]); } R.km += e.road.km; }
      const c = CITY[id]; R.x = c.x; R.y = c.y; R.at = id; R.walking = false;
      drawTrail(); placeRahhal(); setHere(id); followCamera(); updateWalked(); resolve(); return;
    }
    let li = 0, s = 0, last = 0, fAcc = 0, f = 0;
    const speedPx = 135;
    const totalL = legs.reduce((a, e) => a + e.road.L, 0);
    const step = now => {
      if (token !== walkToken) { resolve(); return; }
      const dt = Math.min(64, now - (last || now)) / 1000; last = now;
      const speed = Math.max(speedPx * u, totalL / 7);
      s += speed * dt;
      fAcc += dt * FPS;
      while (fAcc >= 1) { fAcc -= 1; f = (f + 1) % 20; }
      let leg = legs[li];
      while (leg && s > leg.road.L) { s -= leg.road.L; R.km += leg.road.km; R.at = leg.to; li++; leg = legs[li]; }
      if (!leg) {
        const c = CITY[id]; R.x = c.x; R.y = c.y; R.at = id; R.walking = false;
        setFrame(IDLE); placeRahhal(); setHere(id); trailPts.push([c.x, c.y]); drawTrail(); updateWalked();
        resolve(); return;
      }
      const pt = leg.road.p.getPointAtLength(leg.rev ? leg.road.L - s : s);
      const ddx = pt.x - R.x;
      if (Math.abs(ddx) > 0.05) R.dir = ddx >= 0 ? 1 : -1;
      R.x = pt.x; R.y = pt.y;
      const lp = trailPts[trailPts.length - 1];
      if (!lp || Math.hypot(lp[0] - R.x, lp[1] - R.y) > 2.5) { trailPts.push([R.x, R.y]); drawTrail(); }
      setFrame(f); placeRahhal(); followCamera();
      requestAnimationFrame(step);
    };
    setHere(null);
    requestAnimationFrame(step);
  });
}
const walkedTxt = $('#walkedTxt');
let lastWalked = '';
function updateWalked() {
  const txt = R.km < 1 ? t('walkedNone') : t('walked', { km: `<b>${num(Math.round(R.km))}</b>` });
  if (txt !== lastWalked) { walkedTxt.innerHTML = txt; lastWalked = txt; }
}

/* =================== game =================== */
const promptEl = $('#prompt'), promptSub = $('#promptSub'), meta = $('#meta'), chipsEl = $('#chips');
const actionsEl = $('#actions'), card = $('#cityCard'), doneBox = $('#doneBox'), pose = $('#statusPose');
const roundTxt = $('#roundTxt'), timeTxt = $('#timeTxt'), starsTxt = $('#starsTxt');
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z"/></svg>';
let mode = 'explore';
const G = { find: null, order: null, timer: null, cardId: null };

function setPose(name) { const src = `assets/rahhal-${name}.webp`; if (!pose.src.endsWith(src)) pose.src = src; }
function say(p, s = '') { promptEl.textContent = p; promptSub.textContent = s; }
function button(label, cls, fn) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = cls; b.textContent = label; b.addEventListener('click', fn);
  return b;
}
function clearMarks() {
  $$('.city', citiesG).forEach(g => g.classList.remove('peek', 'found', 'wrong', 'pulse', 'pick'));
  $$('.numtag', citiesG).forEach(n => n.remove());
  $$('.region').forEach(r => r.classList.remove('on'));
  svg.classList.remove('quiz', 'dim');
}
function stopTimer() { if (G.timer) { clearInterval(G.timer); G.timer = null; } }
function burst() {
  if (RM.matches) return;
  const box = $('#burst'); box.innerHTML = '';
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i');
    const a = (i / 18) * Math.PI * 2;
    s.style.left = '50%'; s.style.top = '40%';
    s.style.setProperty('--dx', Math.cos(a) * (80 + Math.random() * 90) + 'px');
    s.style.setProperty('--dy', Math.sin(a) * (60 + Math.random() * 80) + 'px');
    box.appendChild(s);
  }
  setTimeout(() => { box.innerHTML = ''; }, 1400);
}
function showCard(id) {
  const c = CITY[id]; G.cardId = id;
  if (!c) { card.hidden = true; return; }
  card.hidden = false;
  const img = $('#ccImg');
  img.src = c.photo; img.alt = lang === 'ar' ? c.capAr : c.capEn;
  $('#ccCap').innerHTML = `<a href="${esc(safeUrl(c.source))}" target="_blank" rel="noopener noreferrer">${credit(c)}</a>`;
  $('#ccName').textContent = cname(c);
  $('#ccAlt').textContent = lang === 'ar' ? c.en : c.ar;
  $('#ccAlt').lang = lang === 'ar' ? 'en' : 'ar';
  $('#ccFact').textContent = lang === 'ar' ? c.factAr : c.factEn;
  $('#ccRegion').textContent = t(c.region);
}
$('#ccSpeak').addEventListener('click', () => speak(CITY[G.cardId]));

function setMode(m) {
  mode = m; walkToken++; R.walking = false; G.pending = null; setFrame(IDLE);
  if (CITY[R.at]) { R.x = CITY[R.at].x; R.y = CITY[R.at].y; placeRahhal(); setHere(R.at); }
  stopTimer(); clearMarks(); resetTrail();
  $$('.modes [role=tab]').forEach(b => {
    const on = b.dataset.mode === m;
    b.setAttribute('aria-selected', String(on));
    if (on) $('#panel').setAttribute('aria-labelledby', b.id);
  });
  meta.hidden = true; chipsEl.hidden = true; doneBox.hidden = true; card.hidden = true;
  actionsEl.innerHTML = '';
  if (m === 'explore') startExplore();
  if (m === 'find') introFind();
  if (m === 'order') startOrder();
}
$$('.modes [role=tab]').forEach(b => b.addEventListener('click', () => { sfx.tap(); setMode(b.dataset.mode); }));
$('.modes').addEventListener('keydown', e => {
  const tabs = $$('.modes [role=tab]'), i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const dirKey = document.documentElement.dir === 'rtl' ? -1 : 1;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) * dirKey + tabs.length) % tabs.length];
    n.focus(); n.click();
  }
});

function onCityTap(id) {
  if (mode === 'explore') return exploreTap(id);
  if (mode === 'find') return findTap(id);
  if (mode === 'order') return orderTap(id);
}

/* ---- explore ---- */
function startExplore() {
  setPose('point');
  say(t('exploreP'), t('exploreS', { city: cname(CITY[R.at]) }));
  showCard(R.at);
}
async function exploreTap(id) {
  sfx.tap();
  // a tap while walking becomes his next stop, so he never jumps back along the road
  if (R.walking) { G.pending = id; say(t('walking', { city: cname(CITY[id]) }), ''); return; }
  if (id === R.at) { showCard(id); speak(CITY[id]); return; }
  say(t('walking', { city: cname(CITY[id]) }), '');
  setPose('point');
  await walkTo(id);
  while (G.pending && mode === 'explore') {
    const nx = G.pending; G.pending = null;
    if (nx !== R.at) await walkTo(nx);
    id = nx;
  }
  if (mode !== 'explore' || R.walking) return;
  say(t('arrived', { city: cname(CITY[id]) }), t('exploreS', { city: cname(CITY[id]) }));
  setPose('wave');
  showCard(id); speak(CITY[id]);
}

/* ---- find the city ---- */
const ROUNDS = 10;
function introFind() {
  setPose('point'); svg.classList.add('quiz');
  say(t('modeFind'), t('findIntro'));
  actionsEl.appendChild(button(t('start'), 'btn', startFind));
}
function startFind() {
  sfx.tap(); doneBox.hidden = true;
  G.find = { queue: shuffle(M.cities.map(c => c.id)).filter(id => id !== R.at).slice(0, ROUNDS), round: 0, stars: 0, t0: Date.now(), busy: false };
  meta.hidden = false;
  stopTimer();
  G.timer = setInterval(updateFindMeta, 1000);
  nextRound();
}
function updateFindMeta() {
  const F = G.find; if (!F) return;
  roundTxt.textContent = t('round', { n: num(Math.min(F.round + 1, ROUNDS)), total: num(ROUNDS) });
  timeTxt.textContent = '⏱ ' + fmtTime(Math.round((Date.now() - F.t0) / 1000));
  starsTxt.innerHTML = STAR + ' ' + num(F.stars);
}
function nextRound() {
  const F = G.find;
  clearMarks(); svg.classList.add('quiz');
  actionsEl.innerHTML = ''; card.hidden = true;
  if (F.round >= ROUNDS) return finishFind();
  F.target = F.queue[F.round]; F.misses = 0; F.busy = false;
  setPose('point');
  say(t('findP', { city: cname(CITY[F.target]) }), t('findS'));
  updateFindMeta();
  speak(CITY[F.target]);
}
async function findTap(id) {
  const F = G.find;
  if (!F || F.busy || !F.target) return;
  const g = cityEls[id];
  if (id === F.target) {
    F.busy = true;
    const won = [3, 2, 1][F.misses] ?? 1;
    F.stars += won;
    sfx.good(); burst();
    g.classList.remove('pulse'); g.classList.add('found');
    $$('.region').forEach(r => r.classList.remove('on'));
    say(t('rightC', { city: cname(CITY[id]) }), '★'.repeat(won));
    setPose('cheer'); updateFindMeta();
    await walkTo(id);
    if (mode !== 'find' || G.find !== F) return;
    showCard(id);
    F.round++;
    actionsEl.innerHTML = '';
    actionsEl.appendChild(button(F.round >= ROUNDS ? t('doneT') : t('next'), 'btn', () => { sfx.tap(); nextRound(); }));
    return;
  }
  F.misses++;
  sfx.bad();
  g.classList.remove('wrong'); void g.getBBox(); g.classList.add('wrong', 'peek');
  setTimeout(() => g.classList.remove('peek', 'wrong'), 1700);
  const target = CITY[F.target];
  if (F.misses === 1) {
    say(t('findP', { city: cname(target) }), t('wrongC', { city: cname(CITY[id]) }) + ' ' + t('hint', { region: T[lang].regionWord[target.region] }));
    $(`.region[data-region="${target.region}"]`).classList.add('on');
  } else if (F.misses === 2) {
    say(t('findP', { city: cname(target) }), t('wrongC', { city: cname(CITY[id]) }) + ' ' + t('hint2'));
    cityEls[F.target].classList.add('pulse');
  } else {
    F.busy = true;
    say(t('reveal'), cname(target));
    cityEls[F.target].classList.add('found');
    await walkTo(F.target);
    if (mode !== 'find' || G.find !== F) return;
    showCard(F.target);
    F.round++;
    actionsEl.innerHTML = '';
    actionsEl.appendChild(button(F.round >= ROUNDS ? t('doneT') : t('next'), 'btn', () => { sfx.tap(); nextRound(); }));
  }
}
function finishFind() {
  const F = G.find; stopTimer();
  const secs = Math.round((Date.now() - F.t0) / 1000);
  const saved = parseInt(store.get('rahhal-best'), 10);
  const best = Math.max(F.stars, Number.isInteger(saved) ? clamp(saved, 0, ROUNDS * 3) : 0);
  store.set('rahhal-best', String(best));
  clearMarks(); meta.hidden = true; card.hidden = true; actionsEl.innerHTML = '';
  say(t('doneT'), '');
  setPose('cheer'); sfx.win(); burst();
  doneBox.hidden = false;
  doneBox.innerHTML = `<img src="assets/rahhal-cheer.webp" alt="" width="640" height="640"><div class="bigstars">★ ${num(F.stars)}</div>
    <h3>${t('doneT')}</h3><p>${t('doneP', { s: num(F.stars), max: num(ROUNDS * 3), time: fmtTime(secs) })}</p><p><b>${t('best', { s: num(best) })}</b></p>`;
  doneBox.appendChild(button(t('again'), 'btn', () => { doneBox.hidden = true; startFind(); }));
  G.find = null;
}

/* ---- north to south ---- */
function pickOrderSet() {
  for (let tries = 0; tries < 200; tries++) {
    const s = shuffle(M.cities).slice(0, 5).sort((a, b) => b.lat - a.lat);
    if (s.every((c, i) => i === 0 || s[i - 1].lat - c.lat > 0.09)) return s.map(c => c.id);
  }
  return ['safad', 'nablus', 'jerusalem', 'hebron', 'beersheba'];
}
function startOrder() {
  clearMarks();
  const ids = pickOrderSet();
  G.order = { expected: ids, step: 0, mistakes: 0, busy: false };
  svg.classList.add('quiz', 'dim');
  ids.forEach(id => cityEls[id].classList.add('pick'));
  setPose('point');
  say(t('orderP'), t('orderS'));
  chipsEl.hidden = false; chipsEl.innerHTML = '';
  shuffle(ids).forEach(id => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.dataset.id = id; b.textContent = cname(CITY[id]);
    b.addEventListener('click', () => orderTap(id));
    chipsEl.appendChild(b);
  });
  actionsEl.innerHTML = '';
  actionsEl.appendChild(button(t('orderNew'), 'pill', () => { sfx.tap(); startOrder(); }));
}
function numTag(id, n) {
  const g = cityEls[id];
  const tg = document.createElementNS(NS, 'g');
  tg.setAttribute('class', 'numtag');
  tg.innerHTML = `<circle class="numdot" cx="0" cy="-20" r="10"/><text class="num" x="0" y="-16" text-anchor="middle">${num(n)}</text>`;
  g.appendChild(tg);
}
async function orderTap(id) {
  const O = G.order;
  if (!O || O.busy || !O.expected.includes(id)) return;
  const chip = $(`.chip[data-id="${id}"]`, chipsEl);
  if (chip.classList.contains('placed')) return;
  if (id === O.expected[O.step]) {
    sfx.good();
    O.step++;
    chip.classList.add('placed'); chip.dataset.n = num(O.step) + '.';
    cityEls[id].classList.add('found'); numTag(id, O.step);
    if (O.step === O.expected.length) {
      O.busy = true;
      const won = O.mistakes === 0 ? 3 : O.mistakes <= 2 ? 2 : 1;
      say(t(O.mistakes === 0 ? 'orderDone' : 'orderDoneOk'), t(won === 1 ? 'orderDoneStars1' : won === 2 ? 'orderDoneStars2' : 'orderDoneStars', { s: num(won) }));
      setPose('cheer'); burst(); sfx.win();
      for (const cid of O.expected) {
        await walkTo(cid);
        if (mode !== 'order' || G.order !== O) return;
      }
      showCard(O.expected[O.expected.length - 1]);
      setPose('wave');
    }
    return;
  }
  O.mistakes++;
  sfx.bad();
  chip.classList.remove('wrong'); void chip.offsetWidth; chip.classList.add('wrong');
  say(t('orderP'), t('orderWrong'));
}

/* =================== city cards gallery =================== */
const cardsEl = $('#cards');
let filter = 'all';
function renderCityCards() {
  const list = M.cities.slice().sort((a, b) => b.lat - a.lat);
  cardsEl.innerHTML = list.map(c => `
    <article class="ccard" data-region="${esc(c.region)}" ${filter !== 'all' && filter !== c.region ? 'hidden' : ''}>
      <div class="ph"><img src="${esc(c.photo)}" alt="${esc(lang === 'ar' ? c.capAr : c.capEn)}" loading="lazy" width="480" height="360"></div>
      <div class="body">
        <h3>${esc(cname(c))} <span lang="${lang === 'ar' ? 'en' : 'ar'}">${esc(lang === 'ar' ? c.en : c.ar)}</span></h3>
        <p>${esc(lang === 'ar' ? c.factAr : c.factEn)}</p>
        <a class="cap" href="${esc(safeUrl(c.source))}" target="_blank" rel="noopener noreferrer">${credit(c)}</a>
        <button class="pill visit" type="button" data-visit="${esc(c.id)}">${esc(t('visit'))}</button>
      </div>
    </article>`).join('');
}
cardsEl.addEventListener('click', e => {
  const b = e.target.closest('[data-visit]');
  if (!b) return;
  sfx.tap();
  if (mode !== 'explore') setMode('explore');
  $('#play').scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth' });
  setTimeout(() => exploreTap(b.dataset.visit), RM.matches ? 0 : 700);
});
$$('.filter button').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  $$('.filter button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('.ccard', cardsEl).forEach(c => { c.hidden = filter !== 'all' && c.dataset.region !== filter; });
}));

/* =================== films =================== */
$$('.film .play').forEach(b => b.addEventListener('click', () => {
  const screen = b.closest('.screen');
  const v = document.createElement('video');
  v.src = b.dataset.src; v.controls = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('aria-label', b.closest('.film').querySelector('h3').textContent);
  screen.innerHTML = ''; screen.appendChild(v);
  v.play().catch(() => { /* user can press play */ });
  v.focus();
}));

/* =================== language =================== */
const langBtn = $('#langBtn');
function applyLang() {
  const html = document.documentElement;
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  langBtn.textContent = t('langBtn'); langBtn.lang = lang === 'ar' ? 'en' : 'ar';
  document.title = lang === 'ar' ? 'رحّال | Rahhal · سافر على خريطة فلسطين' : 'Rahhal | رحّال · Travel the map of Palestine';
  buildBands(); updateCaptions(scrubOn ? shown : 1);
  renderMapLabels(); renderCityCards(); lastWalked = ''; updateWalked();
  refreshPanelText();
}
function refreshPanelText() {
  if (mode === 'explore') { say(t('exploreP'), t('exploreS', { city: cname(CITY[R.at]) })); }
  else if (mode === 'find') {
    const F = G.find;
    if (F && F.target && !F.busy) say(t('findP', { city: cname(CITY[F.target]) }), t('findS'));
    else if (!F) { setMode('find'); return; }
    updateFindMeta();
  } else if (mode === 'order') {
    say(t('orderP'), t('orderS'));
    $$('.chip', chipsEl).forEach(c => { c.textContent = cname(CITY[c.dataset.id]); });
    actionsEl.innerHTML = '';
    actionsEl.appendChild(button(t('orderNew'), 'pill', () => { sfx.tap(); startOrder(); }));
  }
  if (!card.hidden && G.cardId) showCard(G.cardId);
  if (!doneBox.hidden) setMode(mode);
}
langBtn.addEventListener('click', () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('rahhal-lang', lang); sfx.tap(); applyLang(); });

/* =================== entrances & pausing =================== */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    setTimeout(() => e.target.classList.add('settled'), 1200);
    io.unobserve(e.target);
  }
}), { threshold: 0, rootMargin: '0px 0px 25% 0px' });   // start fading in just before it scrolls into view
$$('[data-reveal]').forEach(el => { [...el.children].forEach((c, i) => { if (!c.style.getPropertyValue('--i')) c.style.setProperty('--i', i); }); io.observe(el); });
const offIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('offscreen', !e.isIntersecting)));
$$('section, .mapbox').forEach(s => offIO.observe(s));
document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

/* =================== install as an app =================== */
const installBtns = [$('#installBtn'), ...$$('.install-cta')];
const iosTip = $('#iosTip');
let installPrompt = null;
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const showInstall = on => installBtns.forEach(b => { b.hidden = !on; });
if (!standalone) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; showInstall(true); });
  if (isIOS) showInstall(true);   // iPhone has no install prompt; the button shows the steps instead
}
installBtns.forEach(b => b.addEventListener('click', async () => {
  sfx.tap();
  if (isIOS) {                    // iPhone and iPad install from the Share menu, so show the steps
    iosTip.hidden = !iosTip.hidden;
    if (!iosTip.hidden) setTimeout(() => { iosTip.hidden = true; }, 7000);
  } else if (installPrompt) {
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') showInstall(false);
    } catch (e) { /* the browser refused or the person closed it */ }
    installPrompt = null;
  }
}));
addEventListener('appinstalled', () => showInstall(false));
const secureOrigin = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
if ('serviceWorker' in navigator && secureOrigin) {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* offline mode unavailable */ }); });
}

/* =================== start =================== */
setFrame(IDLE);
applyLang();
setViewBox();
rescale();
setHere(R.at);
setMode('explore');
applyHeroMode();
if (RM.matches) pinToFinalStates();
})();
