// John Murphy — The Reserve Team — shared site behavior
(function () {
  'use strict';

  // ---- New Year 2027: expires automatically January 4 at midnight ET ----
  (function () {
    var start = new Date('2027-01-01T00:00:00-05:00').getTime();
    var end = new Date('2027-01-04T00:00:00-05:00').getTime();
    var now = Date.now();
    if (now < start || now >= end || document.querySelector('.new-year-ribbon')) return;

    var style = document.createElement('style');
    style.textContent = `
      body.new-year-2027 { --ny-ribbon-h: 46px; padding-top: var(--ny-ribbon-h); }
      .new-year-2027 .site-header { top: var(--ny-ribbon-h); }
      .new-year-ribbon {
        position: fixed; inset: 0 0 auto; z-index: 105;
        height: var(--ny-ribbon-h); box-sizing: border-box;
        display: flex; gap: .75em; align-items: center; justify-content: center;
        padding: 0 12px; color: #fff4db; text-decoration: none; text-align: center;
        background: linear-gradient(105deg,#111b30,#243c59 50%,#111b30);
        border-bottom: 1px solid #dfbc76; box-shadow: 0 3px 16px #09111d55;
        font-size: clamp(.72rem, 2.5vw, 1rem); line-height: 1.15;
      }
      .new-year-ribbon strong { color: #ffe0a0; letter-spacing: .08em; text-transform: uppercase; }
      .new-year-ribbon-cta { text-decoration: underline; text-underline-offset: .2em; }
      .new-year-ribbon:hover .new-year-ribbon-cta { color: white; }
      .new-year-ribbon:focus-visible, .new-year-panel a:focus-visible { outline: 2px solid #fff4db; outline-offset: -4px; }
      .new-year-panel {
        position: relative; isolation: isolate; overflow: hidden;
        box-sizing: border-box; width: 100%; max-width: 760px; margin: 0 auto 28px;
        padding: clamp(18px, 3vw, 32px) clamp(12px, 3vw, 28px);
        border: 1px solid #dfbc76aa; border-radius: 4px;
        color: #fff4db; text-align: center;
        background: radial-gradient(ellipse at 50% 100%,#314764 0%,#111b30 74%);
        box-shadow: 0 12px 42px #09111d66;
      }
      .new-year-panel::before, .new-year-panel::after {
        content: '✦'; position: absolute; z-index: -1; top: 11%;
        color: #f5d79a; font-size: clamp(1rem, 4vw, 2.3rem);
        text-shadow: 20px 28px 0 #cf9e5266, -11px 38px 0 #f5d79a66;
        opacity: .65; animation: reserve-year-spark 1.5s ease-in-out 2 alternate;
      }
      .new-year-panel::before { left: 8%; }
      .new-year-panel::after { right: 8%; animation-delay: .35s; }
      @keyframes reserve-year-spark { from { opacity: .35; transform: scale(.8); } to { opacity: .85; transform: scale(1.15); } }
      .new-year-panel .new-year-headline, .new-year-panel .new-year-welcome {
        margin: 0; max-width: none; color: #ffe0a0;
        font-family: var(--serif, Georgia, serif); font-weight: 650; font-style: normal;
        font-size: clamp(1.45rem, 7.4vw, 5.7rem); line-height: 1; letter-spacing: -.035em;
      }
      .new-year-panel .new-year-welcome {
        margin: .35em 0 .65em; font: 700 clamp(.85rem, 3vw, 1.9rem)/1.15 system-ui, sans-serif;
        color: #fff4db; text-transform: uppercase; letter-spacing: .18em;
      }
      .new-year-panel a {
        display: inline-block; padding: .65em 1.2em; background: #f5d79a; color: #111b30;
        border-radius: 2px; font: 700 .82rem/1.2 system-ui, sans-serif; text-decoration: none;
      }
      .new-year-panel a:hover { background: #fff4db; }
      @media (prefers-reduced-motion: reduce) {
        .new-year-panel::before, .new-year-panel::after { animation: none; }
      }
    `;
    document.head.appendChild(style);
    document.body.classList.add('new-year-2027');

    var onListings = /\/listings(?:\.html)?\/?$/.test(window.location.pathname);
    var link = onListings ? '/contact.html' : '/listings.html';
    var action = onListings ? 'Plan a private tour' : 'Explore featured listings';
    var ribbon = document.createElement('a');
    ribbon.className = 'new-year-ribbon';
    ribbon.href = link;
    ribbon.innerHTML = '<strong>Welcome 2027!</strong><span aria-hidden="true">✦</span>' +
      '<span class="new-year-ribbon-cta">' + action + ' &rarr;</span>';
    document.body.insertBefore(ribbon, document.body.firstChild);

    var hero = document.querySelector('.hero .hero-content, .listings-hero-luxe .hero-content');
    var panel;
    if (hero) {
      panel = document.createElement('section');
      panel.className = 'new-year-panel';
      panel.setAttribute('aria-label', 'New Year greeting from The Reserve Team');
      panel.innerHTML = '<p class="new-year-headline">Happy New Year!</p>' +
        '<p class="new-year-welcome">Welcome 2027</p><a href="' + link + '">' + action + ' &rarr;</a>';
      hero.insertBefore(panel, hero.firstChild);
    }

    function expireNewYear() {
      if (Date.now() < end) return;
      document.body.classList.remove('new-year-2027');
      [ribbon, panel, style].forEach(function (el) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
      window.removeEventListener('pageshow', expireNewYear);
    }
    window.setTimeout(expireNewYear, Math.max(0, end - Date.now()));
    window.addEventListener('pageshow', expireNewYear);
  })();

  // Sticky header
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // Reveal on scroll
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

  // Animated counters
  var counterObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      counterObs.unobserve(e.target);
      var el = e.target;
      var target = parseFloat(el.dataset.count);
      var decimals = (el.dataset.count.split('.')[1] || '').length;
      var suffix = el.dataset.suffix || '';
      var dur = 1600, start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(function (el) { counterObs.observe(el); });

  // Testimonial slider
  var slider = document.querySelector('.testimonial-slider');
  if (slider) {
    var slides = slider.querySelectorAll('.t-slide');
    var dots = slider.querySelectorAll('.t-dot');
    var idx = 0, timer = null;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('active', n === idx); });
      dots.forEach(function (d, n) { d.classList.toggle('active', n === idx); });
    }
    function auto() {
      clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 6500);
    }
    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { show(n); auto(); });
    });
    show(0);
    auto();
  }

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var ans = item.querySelector('.faq-a');
      var isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // Sub-nav active state on scroll
  var subnavLinks = document.querySelectorAll('.subnav a');
  if (subnavLinks.length) {
    var targets = Array.prototype.map.call(subnavLinks, function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    var subObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          subnavLinks.forEach(function (a) { a.classList.remove('active'); });
          var match = document.querySelector('.subnav a[href="#' + entry.target.id + '"]');
          if (match) match.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(function (t) { subObs.observe(t); });
  }

  // ---- Lead forms -------------------------------------------------------
  // Submissions POST to the FormSubmit relay so a lead lands in John's inbox
  // even when the visitor has no mail client configured. If the relay ever
  // refuses, we fall back to the old prefilled-email behaviour rather than
  // silently losing the lead.
  var RELAY = 'https://formsubmit.co/ajax/johnmurphy888@gmail.com';

  function fallbackMailto(d, subject, rows) {
    var body = rows.map(function (r) { return r[0] + ': ' + (d.get(r[1]) || ''); }).join('\n');
    return 'mailto:johnmurphy888@gmail.com?subject=' + encodeURIComponent(subject) +
           '&body=' + encodeURIComponent(body);
  }

  function wireLeadForm(selector, subjectFor, rows, msg) {
    var form = document.querySelector(selector);
    if (!form) return;
    var note = form.querySelector('.form-note');
    var btn = form.querySelector('button[type="submit"]');
    var original = note ? note.textContent : '';

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) return; // bot filled the hidden field

      var d = new FormData(form);
      var subject = subjectFor(d);
      d.set('_subject', subject);

      if (note) note.textContent = msg.sending;
      if (btn) btn.disabled = true;

      fetch(RELAY, { method: 'POST', headers: { 'Accept': 'application/json' }, body: d })
        .then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (j) {
          // FormSubmit answers HTTP 200 with success:"false" when it refuses,
          // so the JSON payload decides -- not response.ok.
          if (String(j.success) !== 'true') throw new Error('relay declined');
          form.reset();
          if (btn) btn.disabled = false;
          if (note) note.textContent = msg.ok;
        })
        .catch(function () {
          if (btn) btn.disabled = false;
          if (note) note.textContent = msg.fail;
          window.location.href = fallbackMailto(d, subject, rows);
          setTimeout(function () { if (note) note.textContent = original; }, 8000);
        });
    });
  }

  wireLeadForm('#contact-form',
    function (d) { return 'Website inquiry — ' + (d.get('I want to') || 'General'); },
    [['Name', 'Name'], ['Phone', 'Phone'], ['Email', 'email'],
     ['I want to', 'I want to'], ['Message', 'Message']],
    { sending: 'Sending…',
      ok: 'Thank you — your message is on its way. John responds personally, usually the same day.',
      fail: 'Opening your email app instead… or call/text John at (518) 496-0703.' });

  wireLeadForm('#valuation-form',
    function (d) { return 'Home valuation request — ' + (d.get('Property Address') || ''); },
    [['Name', 'Name'], ['Phone', 'Phone'], ['Email', 'email'],
     ['Property Address', 'Property Address'], ['Selling Timeline', 'Selling Timeline']],
    { sending: 'Sending…',
      ok: 'Thank you — request received. John will follow up with your free valuation shortly.',
      fail: 'Opening your email app instead… or call/text John at (518) 496-0703.' });


  // ---- Listing gallery lightbox ---------------------------------------
  var lb = document.getElementById('lightbox');
  var galItems = Array.prototype.slice.call(document.querySelectorAll('.gal-item'));
  if (lb && galItems.length) {
    var lbImg = lb.querySelector('.lb-img');
    var lbCap = lb.querySelector('.lb-caption');
    var idx = 0, lastFocus = null;

    function render() {
      var el = galItems[idx];
      lbImg.src = el.getAttribute('data-full');
      lbImg.alt = el.getAttribute('data-alt') || '';
      lbCap.textContent = (idx + 1) + ' of ' + galItems.length + ' — ' + (el.getAttribute('data-alt') || '');
    }
    function open(i) {
      idx = i; lastFocus = document.activeElement;
      render(); lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lb-close').focus();
    }
    function close() {
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    function step(d) { idx = (idx + d + galItems.length) % galItems.length; render(); }

    galItems.forEach(function (el, i) {
      el.addEventListener('click', function () { open(i); });
    });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { step(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (ev) { if (ev.target === lb) close(); });
    document.addEventListener('keydown', function (ev) {
      if (lb.hidden) return;
      if (ev.key === 'Escape') close();
      else if (ev.key === 'ArrowLeft') step(-1);
      else if (ev.key === 'ArrowRight') step(1);
    });
  }


  // ---- Listing payment estimator --------------------------------------
  var calc = document.querySelector('.calc-card');
  if (calc) {
    var elPrice = calc.querySelector('.calc-price'),
        elDown  = calc.querySelector('.calc-down'),
        elRate  = calc.querySelector('.calc-rate'),
        elTerm  = calc.querySelector('.calc-term'),
        outVal  = calc.querySelector('.calc-value'),
        outSub  = calc.querySelector('.calc-sub');

    function money(n) {
      return '$' + Math.round(n).toLocaleString('en-US');
    }
    function recalc() {
      var price = parseFloat((elPrice.value || '').replace(/[^0-9.]/g, '')) || 0;
      var downPct = parseFloat(elDown.value) || 0;
      var rate = parseFloat(elRate.value) || 0;
      var years = parseInt(elTerm.value, 10) || 30;
      var principal = price * (1 - downPct / 100);
      var i = rate / 100 / 12;
      var n = years * 12;
      var pmt = i === 0 ? principal / n
                        : principal * i / (1 - Math.pow(1 + i, -n));
      if (!isFinite(pmt) || pmt <= 0) { outVal.textContent = '—'; outSub.textContent = ''; return; }
      outVal.textContent = money(pmt) + ' / mo';
      outSub.textContent = money(principal) + ' financed after a ' + money(price * downPct / 100) +
                           ' down payment, over ' + years + ' years.';
    }
    [elPrice, elDown, elRate, elTerm].forEach(function (el) {
      el.addEventListener('input', recalc);
    });
    elPrice.addEventListener('blur', function () {
      var v = parseFloat((elPrice.value || '').replace(/[^0-9.]/g, ''));
      if (v) elPrice.value = '$' + Math.round(v).toLocaleString('en-US');
    });
    recalc();
  }

  // Per-listing inquiry form uses the same relay + fallback as the other forms
  wireLeadForm('#listing-form',
    function (d) { return 'Listing inquiry — ' + (d.get('Property') || '') + ' (MLS ' + (d.get('MLS Number') || '') + ')'; },
    [['Name', 'Name'], ['Phone', 'Phone'], ['Email', 'email'],
     ['Property', 'Property'], ['MLS Number', 'MLS Number'],
     ['I would like to', 'I would like to'], ['Message', 'Message']],
    { sending: 'Sending…',
      ok: 'Thank you — your inquiry is on its way. John or Deb will be in touch, usually the same day.',
      fail: 'Opening your email app instead… or call/text John at (518) 496-0703.' });

})();
