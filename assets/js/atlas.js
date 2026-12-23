/* أطلس لنقل العفش: الكاروسيل والحركة ونموذج واتساب وأحداث التتبع */
(function () {
  'use strict';
  var dl = window.dataLayer = window.dataLayer || [];
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* أحداث التتبع: نفس أسماء الموقع السابق call_click و whatsapp_click و quote_submit */
  $$('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () { dl.push({ event: 'call_click', call_location: a.dataset.callLocation || 'page', call_phone: a.dataset.phone }); });
  });
  $('.d-wa').addEventListener('click', function () { dl.push({ event: 'whatsapp_click', call_location: 'float' }); });

  /* الهيدر والقائمة */
  var top = $('.top'), nav = $('#nav'), burger = $('.burger');
  var menu = function (open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.matches('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

  /* الكاروسيل: صورة كل 4 ثواني.
     حركتين بالتبادل: كراتين بتترص فوق بعض، وباب صندوق العربية بيتفتح شريحة شريحة */
  var deck = $('.deck'), slides = $$('.slide'), dots = $$('.d-dot'), cur = 0, turn = 0, timer, stopped = false, held = false, visible = true;
  var frame = $('.slides'), layer, zoom;
  var run = function () {
    clearTimeout(timer);
    deck.classList.toggle('paused', stopped);
    if (zoom) { if (stopped) zoom.pause(); else if (zoom.playState === 'paused') zoom.play(); }
    if (!stopped && !held && visible) timer = setTimeout(function () { go(cur + 1, 1); }, 4000);
  };
  /* تقطيع الصورة لأجزاء، كل جزء شايل مكانه من الصورة */
  var cut = function (img, cols, rows) {
    var w = frame.clientWidth, h = frame.clientHeight, look = getComputedStyle(img).transform, out = [];
    layer = document.createElement('div'); layer.className = 'fx'; layer.setAttribute('aria-hidden', 'true');
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = Math.round(w * c / cols), y = Math.round(h * r / rows), d = document.createElement('div'), im = new Image();
      d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + (Math.round(w * (c + 1) / cols) - x) + 'px;height:' + (Math.round(h * (r + 1) / rows) - y) + 'px';
      im.alt = ''; im.src = img.currentSrc || img.src;
      im.style.cssText = 'left:' + -x + 'px;top:' + -y + 'px;width:' + w + 'px;height:' + h + 'px;transform:' + look;
      d.appendChild(im); layer.appendChild(d); out.push({ el: d, r: r, c: c });
    }
    frame.appendChild(layer);
    return out;
  };
  var boxes = function (img, dir) {
    var cols = 4, rows = 3, h = frame.clientHeight, last;
    cut(img, cols, rows).forEach(function (t) {
      var k = (rows - 1 - t.r) * cols + (dir > 0 ? cols - 1 - t.c : t.c), tilt = k % 2 ? 7 : -7;
      var a = t.el.animate([
        { transform: 'translateY(' + -(h * (t.r + 1) / rows + 40) + 'px) rotate(' + tilt + 'deg)', easing: 'cubic-bezier(.5,0,.8,.6)' },
        { transform: 'none', offset: .7, easing: 'ease-out' },
        { transform: 'translateY(-7px)', offset: .84, easing: 'ease-in' },
        { transform: 'none' }], { duration: 520, delay: k * 55, fill: 'both' });
      if (k === cols * rows - 1) last = a;
    });
    return last;
  };
  var door = function (img) {
    var rows = 8, last;
    cut(img, 1, rows).forEach(function (t) {
      t.el.style.transformOrigin = '50% 0';
      var a = t.el.animate([{ transform: 'none', opacity: 1 }, { transform: 'rotateX(60deg)', opacity: 1, offset: .7 }, { transform: 'rotateX(90deg)', opacity: 0 }],
        { duration: 460, delay: (rows - 1 - t.r) * 75, easing: 'ease-in', fill: 'both' });
      if (t.r === 0) last = a;
    });
    return last;
  };
  /* تقريب هادي للصورة المعروضة */
  var drift = function () {
    if (calm || !slides[cur].animate) return;
    zoom = $('img', slides[cur]).animate([{ transform: 'none' }, { transform: 'scale(1.07)' }], { duration: 5200, easing: 'linear', fill: 'forwards' });
    if (stopped) zoom.pause();
  };
  var go = function (n, dir) {
    var old = cur, before = zoom; cur = (n + slides.length) % slides.length;
    var now = slides[cur], img = $('img', now), prev = $('img', slides[old]);
    if (layer) { layer.remove(); layer = null; }
    slides.forEach(function (s, i) { s.classList.toggle('on', i === cur); s.classList.toggle('was', i === old && old !== cur); s.classList.remove('wait'); });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    $('img', slides[(cur + 1) % slides.length]).loading = 'eager';   /* الصورة الجاية تبقى جاهزة */
    zoom = null;
    if (old !== cur && !calm && now.animate) {
      var end;
      if (!img.complete || !img.naturalWidth) end = now.animate([{ opacity: 0 }, { opacity: 1 }], 500);
      else if (turn++ % 2 === 0) { now.classList.add('wait'); end = boxes(img, dir); }
      else end = door(prev);
      if (before) before.pause();
      var mine = layer;
      end.onfinish = function () {
        if (before) before.cancel();
        if (slides[cur] !== now || layer !== mine) return;
        var hidden = now.classList.contains('wait');
        now.classList.remove('wait');
        if (mine) { mine.remove(); layer = null; }
        if (hidden) $('figcaption', now).animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' });
        drift();
      };
      stale.forEach(function (z) { z.cancel(); }); stale = before ? [before] : [];
    } else { if (before) before.cancel(); drift(); }
    run();
  };
  var stale = [];   /* تقريب صور سابقة لسه ما اتلغاش لو العميل قلب بسرعة */
  dots.forEach(function (d, i) { d.addEventListener('click', function () { if (i !== cur) go(i, i > cur ? 1 : -1); }); });
  var play = $('.d-play');
  play.addEventListener('click', function () { stopped = !stopped; play.setAttribute('aria-label', stopped ? 'تشغيل الحركة' : 'إيقاف الحركة'); run(); });
  deck.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { held = true; run(); } });
  deck.addEventListener('focusout', function () { held = false; run(); });
  var x0 = 0;
  frame.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  frame.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(cur + (d > 0 ? 1 : -1), d > 0 ? 1 : -1); });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; run(); }).observe(deck);
  go(0, 1);

  /* العربية تتحرك على الطريق مع التمرير */
  var road = $('.road'), steps = $$('.road li'), tick = false;
  var drive = function () {
    tick = false;
    top.classList.toggle('stuck', window.scrollY > 8);
    var r = road.getBoundingClientRect(), h = window.innerHeight;
    var p = calm ? 1 : Math.min(1, Math.max(0, (h * .82 - r.top) / (h * .4 + r.height * .5)));
    road.style.setProperty('--p', p.toFixed(4));
    steps.forEach(function (s, i) { s.classList.toggle('on', p >= i / steps.length + .02); });
  };
  var ask = function () { if (!tick) { tick = true; requestAnimationFrame(drive); } };
  window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask); drive();

  /* القسم الحالي في القائمة */
  var links = $$('#nav a');
  var spy = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.hash === '#' + e.target.id); }); }); }, { rootMargin: '-45% 0px -50%' });
  $$('main section[id]').forEach(function (s) { spy.observe(s); });

  /* خريطة المحافظات */
  var rb = $$('.r-btn'), rg = $$('.m-route'), ri = 0, rt, touched = false;
  var route = function (k) {
    rb.forEach(function (b, i) { var on = b.dataset.route === k; b.setAttribute('aria-pressed', on); if (on) ri = i; });
    rg.forEach(function (g) { g.classList.toggle('on', g.dataset.route === k); });
  };
  rb.forEach(function (b) { b.addEventListener('click', function () { touched = true; clearInterval(rt); route(b.dataset.route); }); });
  route('alex');
  new IntersectionObserver(function (es) {
    clearInterval(rt);
    if (es[0].isIntersecting && !touched && !calm) rt = setInterval(function () { route(rb[(ri + 1) % rb.length].dataset.route); }, 5000);
  }, { threshold: .3 }).observe($('.map'));

  /* تكبير الصور */
  var box = $('.box');
  $$('.g').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!box.showModal) return;
      e.preventDefault();
      var im = $('img', box); im.src = a.href; im.alt = a.dataset.cap; $('p', box).textContent = a.dataset.cap; box.showModal();
    });
  });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('button')) box.close(); });

  /* الجملة المتغيرة فوق رقم الهاتف */
  var lines = $$('.rot em'), li = 0;
  if (!calm) setInterval(function () { lines[li].classList.remove('on'); li = (li + 1) % lines.length; lines[li].classList.add('on'); }, 2800);

  /* نموذج السعر يفتح واتساب برسالة جاهزة */
  var form = $('#lpQuote'), dock = $('.dock'), v = function (id) { return document.getElementById(id); };
  var now = new Date();
  v('qDate').min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.addEventListener('focusin', function (e) { if (window.innerWidth < 992 && e.target.matches('input,textarea')) dock.classList.add('hide'); });
  form.addEventListener('focusout', function () { dock.classList.remove('hide'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var digits = v('qPhone').value.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, '');
    var badName = !v('qName').value.trim(), badPhone = digits.length < 10;
    v('qName').classList.toggle('is-invalid', badName); v('qPhone').classList.toggle('is-invalid', badPhone);
    v('qName').setAttribute('aria-invalid', badName); v('qPhone').setAttribute('aria-invalid', badPhone);
    $('.err', form).hidden = !(badName || badPhone);
    if (badName || badPhone) { (badName ? v('qName') : v('qPhone')).focus(); return; }
    var kw = (dl.filter(function (x) { return x && x.lp_keyword; })[0] || {}).lp_keyword || 'نقل عفش';
    var rows = [['الاسم', v('qName').value], ['الموبايل', digits], ['من', v('qFrom').value], ['إلى', v('qTo').value], ['الموعد', v('qDate').value], ['التفاصيل', v('qMsg').value]];
    var msg = 'طلب سعر: ' + kw + '\n' + rows.filter(function (r) { return r[1].trim(); }).map(function (r) { return r[0] + ': ' + r[1].trim(); }).join('\n');
    dl.push({ event: 'quote_submit', quote_channel: 'whatsapp' });
    window.location.href = form.action + '?text=' + encodeURIComponent(msg);
  });
})();
