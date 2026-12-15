// Child-safe Google AdSense slots.
// OFF until a real publisher ID is filled in below; while off, nothing loads from Google
// and the ad spaces stay hidden.
(() => {
  'use strict';
  const ADSENSE_CLIENT = '';                 // your publisher ID, for example 'ca-pub-1234567890123456'
  const SLOTS = {                            // the ad unit ID AdSense gives you for each space (numbers only)
    'after-how': '',
    'after-cities': '',
    'before-footer': ''
  };

  if (!/^ca-pub-\d{16}$/.test(ADSENSE_CLIENT)) return;
  const spaces = [...document.querySelectorAll('.ad-slot')].filter(s => /^\d{6,}$/.test(SLOTS[s.dataset.slot] || ''));
  if (!spaces.length) return;
  document.documentElement.classList.add('ads-on');

  const lib = document.createElement('script');
  lib.async = true;
  lib.crossOrigin = 'anonymous';
  lib.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE_CLIENT;
  document.head.appendChild(lib);

  // fill a space only when it comes near the screen, so the game loads first
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', ADSENSE_CLIENT);
    ins.setAttribute('data-ad-slot', SLOTS[e.target.dataset.slot]);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    ins.setAttribute('data-tag-for-age-treatment', '1');   // child-directed: no personalised ads, no remarketing
    e.target.appendChild(ins);
    e.target.classList.add('filled');
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (err) { /* ad blocked or unavailable */ }
  }), { rootMargin: '300px 0px' });
  spaces.forEach(s => { s.classList.add('active'); io.observe(s); });
})();
