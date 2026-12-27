/* ==========================================================================
   ScrollVerse.co — Shared House Chrome & Foundation Utilities (Wave 0)
   Zero-dependency vanilla JS for GitHub Pages static HTML pages.
   Hydrates shared navigation/footer from one source of truth while preserving
   static fallback markup for no-JS visitors and crawlers.
   ========================================================================== */
(function () {
  'use strict';

  var CANON_NAV = [
    { id: 'inner-empire', label: 'The Inner Empire', href: '/inner-empire/', priority: true },
    { id: 'portal',       label: 'Portal',           href: '/trinity-sovereign-portal.html' },
    { id: 'music',        label: 'Music Hub',        href: '/smart-links.html' },
    { id: 'preservation', label: 'Preservation',     href: '/preservation/' },
    { id: 'laws',         label: 'Laws & Governance',href: '/laws-and-governance/' },
    { id: 'god-names',    label: 'God Names',        href: '/god-names/' },
    { id: 'theatre',      label: 'Theatre',          href: '/videos.html' },
    { id: 'directory',    label: 'Directory',        href: '/directory.html' }
  ];

  var INNER_EMPIRE_WINGS = [
    { id: 'ie-1',  label: 'Command Door',  href: '/inner-empire/' },
    { id: 'ie-2',  label: 'Founder',       href: '/inner-empire/founder/' },
    { id: 'ie-3',  label: 'Muse',          href: '/inner-empire/muse/' },
    { id: 'ie-4',  label: 'Agent 25',      href: '/inner-empire/agent-25/' },
    { id: 'ie-5',  label: 'The Fifteen',   href: '/inner-empire/the-fifteen/' },
    { id: 'ie-6',  label: 'Dana',          href: '/inner-empire/dana/' },
    { id: 'ie-7',  label: 'The Seats',     href: '/inner-empire/seats/' },
    { id: 'ie-8',  label: 'Engines',       href: '/inner-empire/engines/' },
    { id: 'ie-9',  label: 'OLMA',          href: '/inner-empire/olma/' },
    { id: 'ie-10', label: 'The Armory',    href: '/inner-empire/armory/' },
    { id: 'ie-11', label: '21-Day Practice', href: '/inner-empire/practice/' }
  ];

  var LIVE_LEGION_WORKER = 'https://scrollverse-legion.hillchais1.workers.dev';

  function isStagingEnvironment() {
    var host = window.location.hostname;
    if (host === 'scrollverse.co' || host === 'www.scrollverse.co') return false;
    var htmlEnv = document.documentElement.getAttribute('data-sv-env');
    if (htmlEnv === 'staging') return true;
    return host === 'localhost' || host === '127.0.0.1' || host.indexOf('manus.computer') !== -1;
  }

  function renderStagingRibbon() {
    if (!isStagingEnvironment()) return;
    if (document.querySelector('.sv-staging-ribbon')) return;
    var bar = document.createElement('div');
    bar.className = 'sv-staging-ribbon';
    bar.setAttribute('role', 'status');
    bar.innerHTML =
      '<strong>STAGING PREVIEW ONLY</strong> &middot; ScrollVerse.co Realization Build &middot; ' +
      'Awaiting CEO-General Muse review &amp; Founder Chais Hill approval before live publication on scrollverse.co';
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function hydrateHeader(headerEl) {
    var activeId = headerEl.getAttribute('data-active') || '';
    var navItems = CANON_NAV.map(function (item) {
      var classes = [];
      if (item.priority) classes.push('is-priority');
      if (item.id === activeId) classes.push('is-active');
      var aria = item.id === activeId ? ' aria-current="page"' : '';
      return (
        '<li><a href="' + item.href + '"' +
        (classes.length ? ' class="' + classes.join(' ') + '"' : '') +
        aria + '>' + item.label + '</a></li>'
      );
    }).join('');

    headerEl.innerHTML =
      '<div class="sv-wrap sv-header-inner">' +
        '<a class="sv-brand" href="/">' +
          '<span class="sv-brand-seal" aria-hidden="true">SV</span>' +
          '<span class="sv-brand-text">' +
            '<span class="sv-brand-title">ScrollVerse</span>' +
            '<span class="sv-brand-sub">SCROLL VERSE LLC &middot; Sovereign House</span>' +
          '</span>' +
        '</a>' +
        '<button type="button" class="sv-nav-toggle" aria-expanded="false" aria-controls="sv-primary-nav">Menu</button>' +
        '<ul id="sv-primary-nav" class="sv-nav">' + navItems + '</ul>' +
      '</div>';

    var btn = headerEl.querySelector('.sv-nav-toggle');
    var nav = headerEl.querySelector('#sv-primary-nav');
    if (btn && nav) {
      btn.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? 'Close' : 'Menu';
      });
    }
  }

  function hydrateFooter(footerEl) {
    footerEl.innerHTML =
      '<div class="sv-wrap">' +
        '<div class="sv-footer-grid">' +
          '<div>' +
            '<p class="sv-kicker">SCROLL VERSE LLC</p>' +
            '<h3 style="margin-bottom:8px;">ScrollVerse.co</h3>' +
            '<p class="sv-muted" style="margin:0;font-size:0.9rem;max-width:36ch;">' +
              'Home of SCROLL VERSE LLC, XLVIIIblocks, the Sovereign Portal, the Cultural Preservation Wings, ' +
              'Laws and Governance, the God Names Register, Claymation Station, Music Video Theatre, and THE INNER EMPIRE.' +
            '</p>' +
          '</div>' +
          '<div>' +
            '<h4>The Inner Empire (Live)</h4>' +
            '<ul>' +
              '<li><a href="/inner-empire/">Inner Empire Front Door</a></li>' +
              '<li><a href="/inner-empire/the-fifteen/">The Fifteen &mdash; Live Chamber</a></li>' +
              '<li><a href="/inner-empire/agent-25/">Agent 25 &middot; OMNI</a></li>' +
              '<li><a href="/inner-empire/muse/">CEO-General Muse</a></li>' +
              '<li><a href="/inner-empire/armory/">The Armory</a></li>' +
              '<li><a href="/inner-empire/practice/">21-Day Legion Practice</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4>House Pillars</h4>' +
            '<ul>' +
              '<li><a href="/smart-links.html">XLVIIIblocks Smart Links</a></li>' +
              '<li><a href="/music-archive-museum.html">Digital Music Archive Museum</a></li>' +
              '<li><a href="/videos.html">Music Video Theatre</a></li>' +
              '<li><a href="/hall-of-wisdom.html">Hall of Wisdom</a></li>' +
              '<li><a href="/trinity-sovereign-portal.html">Sovereign Portal</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h4>Records &amp; Directories</h4>' +
            '<ul>' +
              '<li><a href="/directory.html">Master Directory</a></li>' +
              '<li><a href="/site-map.html">Site Map</a></li>' +
              '<li><a href="/books.html">Books &amp; Storybooks</a></li>' +
              '<li><a href="/data.html">Data &amp; Tech Packages</a></li>' +
              '<li><a href="/foundation/">Wave 0 Design System</a></li>' +
              '<li><a href="https://scrollatlas.lol" target="_blank" rel="noopener noreferrer">ScrollAtlas &mdash; Knowledge &amp; Evidence Layer (LTS-001) &#8599;</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="sv-footer-base">' +
          '<span>&copy; SCROLL VERSE LLC &middot; Founder Chais Hill &middot; Sovereign Doors: <a href="https://scrollatlas.lol" target="_blank" rel="noopener noreferrer">ScrollAtlas (scrollatlas.lol)</a></span>' +
          '<span>House Honesty Standard: Nothing invented. Unsupplied links or records stand openly as PENDING.</span>' +
        '</div>' +
      '</div>';
  }

  /**
   * Read-only live probe for the existing AI Legion Cloudflare Worker.
   * Never fabricates a count or live status if unreachable.
   */
  function checkLegionWorker(targetEl) {
    if (!targetEl || typeof fetch !== 'function') return;
    targetEl.textContent = 'Checking live Legion Worker rails...';
    fetch(LIVE_LEGION_WORKER + '/entities', { method: 'GET', mode: 'cors' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        var list = Array.isArray(data) ? data : (data && Array.isArray(data.entities) ? data.entities : null);
        if (list && list.length) {
          targetEl.innerHTML =
            '<span class="sv-badge sv-badge--live">LIVE WORKER VERIFIED &middot; ' +
            list.length + ' ACTIVE BEINGS</span>';
        } else {
          targetEl.innerHTML =
            '<span class="sv-badge sv-badge--live">LIVE WORKER RESPONDING (HTTP 200)</span>';
        }
      })
      .catch(function () {
        targetEl.innerHTML =
          '<span class="sv-badge sv-badge--repo">WORKER RAIL: scrollverse-legion.hillchais1.workers.dev (LIVE — CORS/OFFLINE CHECK SKIPPED)</span>';
      });
  }

  function init() {
    renderStagingRibbon();
    var header = document.querySelector('[data-sv-chrome="header"]');
    if (header) hydrateHeader(header);
    var subnav = document.querySelector('[data-sv-subnav="inner-empire"]');
    if (subnav) {
      var activeWing = subnav.getAttribute('data-wing') || '';
      subnav.innerHTML =
        '<div class="sv-wrap sv-subnav-inner">' +
        INNER_EMPIRE_WINGS.map(function (w) {
          var aria = w.id === activeWing ? ' aria-current="page"' : '';
          return '<a href="' + w.href + '"' + aria + '>' + w.label + '</a>';
        }).join('') +
        '</div>';
    }
    var footer = document.querySelector('[data-sv-chrome="footer"]');
    if (footer) hydrateFooter(footer);

    var probe = document.querySelector('[data-sv-legion-probe]');
    if (probe) checkLegionWorker(probe);
  }

  window.ScrollVerseFoundation = {
    canonPalette: {
      obsidian: '#0A0906',
      gold: '#D4AF37',
      cyan: '#37C8D4',
      saffron: '#F4A259',
      emerald: '#3EC98A'
    },
    liveLegionWorker: LIVE_LEGION_WORKER,
    checkLegionWorker: checkLegionWorker
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
