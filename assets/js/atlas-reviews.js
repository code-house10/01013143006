/* التقييمات العائمة مع خريطة صغيرة لكل منطقة.
   لإضافة تقييم: انسخ سطر واكتب كلام العميل زي ما هو بعد موافقته.
   stars: عدد النجوم اللي العميل اختارها فعلاً. لو مش معروف احذفها، والتقييم يظهر من غير نجوم.
   at: [خط العرض، خط الطول] لمكان الدبوس. */
window.ATLAS_REVIEWS = [
  { name: 'أحمد مصطفى', stars: 5, area: 'مدينة نصر', at: [30.056, 31.345], text: 'خدمة ممتازة والتزام بالمواعيد والعفش وصل سليم.' },
  { name: 'محمد شريف', stars: 4, area: 'التجمع الخامس', at: [30.008, 31.43], text: 'ناس محترمة وشغل احترافي في نقل العفش.' },
  { name: 'محمود خالد', stars: 5, area: 'مصر الجديدة', at: [30.091, 31.325], text: 'تغليف ممتاز وتعامل راقي من أول المكالمة.' },
  { name: 'كريم عادل', stars: 5, area: 'الشيخ زايد', at: [30.04, 30.985], text: 'تجربة ممتازة وسرعة في النقل بدون أي مشاكل.' },
  { name: 'عمرو سمير', stars: 4, area: '6 أكتوبر', at: [29.965, 30.935], text: 'فريق منظم ومحافظين على كل قطعة في العفش.' },
  { name: 'إبراهيم حسن', stars: 5, area: 'المعادي', at: [29.962, 31.262], text: 'شغل ممتاز وأسعار مناسبة والتزام تام.' },
  { name: 'مصطفى أحمد', stars: 5, area: 'الرحاب', at: [30.06, 31.49], text: 'نقل سريع وآمن وفريق محترم جدًا.' },
  { name: 'حسام الدين', stars: 4, area: 'المهندسين', at: [30.057, 31.2], text: 'خدمة راقية وتنظيم ممتاز من البداية للنهاية.' },
  { name: 'سماح منصور', stars: 5, area: 'شيراتون', at: [30.105, 31.375], text: 'تجربة مريحة جدًا والتعامل كان في منتهى الذوق.' },
  { name: 'منى أحمد', stars: 5, area: 'الدقي', at: [30.038, 31.211], text: 'العفش وصل بحالة ممتازة والتغليف كان رائع.' }
];
(function () {
  'use strict';
  var all = window.ATLAS_REVIEWS, quote = document.getElementById('quote');

  /* خريطة تعبيرية للقاهرة الكبرى، وكل تقييم يعرض الجزء الخاص بمنطقته */
  var K = 1000, X = function (lon) { return (lon - 30.8) * .866 * K; }, Y = function (lat) { return (30.25 - lat) * K; };
  var path = function (pts, close) {
    var p = pts.map(function (q) { return [X(q[1]), Y(q[0])]; }), n = p.length, d = '';
    var mid = function (a, b) { return ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); };
    if (close) { d = 'M' + mid(p[n - 1], p[0]); p.forEach(function (a, i) { d += 'Q' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + mid(a, p[(i + 1) % n]); }); return d + 'Z'; }
    d = 'M' + p[0].map(function (v) { return v.toFixed(1); }).join(' ');
    for (var i = 1; i < n - 1; i++) d += 'Q' + p[i][0].toFixed(1) + ' ' + p[i][1].toFixed(1) + ' ' + mid(p[i], p[i + 1]);
    return d + 'L' + p[n - 1].map(function (v) { return v.toFixed(1); }).join(' ');
  };
  var NILE = path([[30.2, 31.12], [30.13, 31.2], [30.1, 31.236], [30.07, 31.226], [30.045, 31.229], [30.02, 31.222], [29.99, 31.226], [29.96, 31.243], [29.92, 31.275], [29.84, 31.292]]);
  var RING = path([[30.13, 31.3], [30.12, 31.375], [30.06, 31.41], [30, 31.385], [29.972, 31.31], [29.985, 31.22], [30, 31.14], [30.05, 31.145], [30.1, 31.18], [30.14, 31.24]], true);
  var ROADS = [
    [[30.06, 31.205], [30.055, 31.08], [30.045, 30.98], [29.97, 30.92], [29.9, 30.88]],
    [[30.02, 31.2], [29.985, 31.13], [29.97, 31.03], [29.96, 30.9]],
    [[30.1, 30.99], [30.03, 31.01], [29.95, 30.98]],
    [[30.095, 31.33], [30.085, 31.42], [30.09, 31.5], [30.1, 31.62], [30.12, 31.8]],
    [[30.095, 31.325], [30.125, 31.345], [30.17, 31.43]],
    [[30.02, 31.275], [30.01, 31.3], [30.005, 31.325]],
    [[30.12, 31.59], [30.085, 31.625], [30.06, 31.68]],
    [[30.03, 31.38], [30.015, 31.43], [30.01, 31.5], [30.02, 31.56]],
    [[30.11, 31.38], [30.07, 31.345], [30.02, 31.31], [29.95, 31.285], [29.87, 31.31]],
    [[30.12, 31.4], [30.095, 31.34], [30.06, 31.285], [30.01, 31.24]],
    [[30.07, 31.24], [30.066, 31.32], [30.05, 31.36], [30.045, 31.41]],
    [[30.09, 31.5], [30.05, 31.475], [30, 31.47], [29.96, 31.44]],
    [[30.09, 31.2], [30.06, 31.195], [30.03, 31.21], [29.95, 31.215]]
  ].map(function (r) { return path(r); });
  var blob = function (lat, lon, rx, ry, c) { return '<ellipse cx="' + X(lon) + '" cy="' + Y(lat) + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '"/>'; };
  var BASE = '<rect x="-100" y="-50" width="1150" height="600" fill="#dfe6f3"/>' +
    '<rect x="-100" y="-50" width="1150" height="600" fill="url(#frGrid)"/>' +
    [[30.04, 31.262, 7, 9], [30.047, 31.223, 3, 7], [30.075, 31.35, 9, 5], [30.022, 31.213, 6, 5], [29.968, 31.28, 6, 4], [30.03, 31.455, 9, 6], [30.065, 31.505, 6, 5], [30.05, 31, 8, 5], [30.028, 30.968, 6, 5], [29.975, 30.95, 9, 6], [29.95, 30.915, 6, 5], [30.1, 31.34, 5, 4], [30.052, 31.188, 4, 3], [30.012, 31.405, 6, 5], [30.1, 31.65, 9, 6], [30.075, 31.62, 7, 5], [30.02, 31.305, 6, 4], [30.135, 31.36, 6, 4]].map(function (g) { return blob(g[0], g[1], g[2], g[3], '#a5dbae'); }).join('') +
    '<rect x="' + X(31.392) + '" y="' + Y(30.135) + '" width="38" height="20" rx="4" fill="#d3daea"/>' +
    '<path d="M' + (X(31.392) + 5) + ' ' + (Y(30.135) + 14) + 'l28-8" stroke="#fff" stroke-width="3"/>' +
    '<path d="M' + X(31.128) + ' ' + Y(29.972) + 'l6-10 6 10zM' + (X(31.128) + 9) + ' ' + Y(29.972) + 'l4-7 4 7z" fill="#e2b85a"/>' +
    '<path d="' + NILE + '" fill="none" stroke="#8cc4f3" stroke-width="10"/>' +
    [RING].concat(ROADS).map(function (d) { return '<path d="' + d + '" fill="none" stroke="#a9b6d3" stroke-width="4.6"/>'; }).join('') +
    ROADS.map(function (d) { return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="3"/>'; }).join('') +
    '<path d="' + RING + '" fill="none" stroke="#FFC527" stroke-width="3"/>';
  var MAP = function (at, w, h) {
    return '<svg viewBox="' + (X(at[1]) - w / 2).toFixed(1) + ' ' + (Y(at[0]) - h * .58).toFixed(1) + ' ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice"><defs><pattern id="frGrid" width="7" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><path d="M0 0H7M0 0V6" stroke="#f9fbff" stroke-width="1.5"/></pattern></defs>' + BASE + '</svg>' +
      '<i class="fr-ring"></i><svg class="fr-pin" viewBox="0 0 30 40"><path d="M15 1C7 1 1 7 1 15c0 10 14 24 14 24s14-14 14-24C29 7 23 1 15 1z" fill="#e23d2e" stroke="#fff" stroke-width="2"/><circle cx="15" cy="15" r="5.500" fill="#fff"/></svg>';
  };

  /* خريطة المنطقة داخل صفحتها */
  Array.prototype.forEach.call(document.querySelectorAll('.amap'), function (m) {
    m.insertAdjacentHTML('afterbegin', '<div class="fr-map" aria-hidden="true">' + MAP(m.dataset.at.split(',').map(Number), 130, 88) + '</div>');
    new IntersectionObserver(function (es, io) { if (es[0].isIntersecting) { m.classList.add('show'); io.disconnect(); } }, { threshold: .4 }).observe(m);
  });
  if (!all.length) return;
  /* تقييم نفس المنطقة يظهر الأول في صفحتها */
  var here = document.body.dataset.area;
  all = all.filter(function (r) { return r.area === here; }).concat(all.filter(function (r) { return r.area !== here; }));

  var box = document.createElement('aside');
  box.className = 'fr'; box.setAttribute('aria-label', 'آراء العملاء');
  box.innerHTML = '<div class="fr-map" aria-hidden="true"></div><div class="fr-b"><p class="fr-n"><b></b><span></span></p><p class="fr-st" role="img"></p><p class="fr-t"></p></div><button type="button" aria-label="إغلاق التقييمات"><svg class="i" aria-hidden="true"><use href="#i-x"/></svg></button>';
  document.body.appendChild(box);
  var q = function (s) { return box.querySelector(s); };

  var i = -1, timer, closed = false, held = false, blocked = false;
  var later = function (fn, ms) { clearTimeout(timer); timer = setTimeout(fn, ms); };
  var hide = function () {
    if (held) return later(hide, 1500);
    box.classList.remove('show'); later(show, 2000);   /* ثانيتين بين كل تقييم والتاني */
  };
  var show = function () {
    if (closed) return;
    if (blocked || document.hidden) return later(show, 1500);
    i = (i + 1) % all.length;
    var r = all[i];
    q('.fr-map').innerHTML = MAP(r.at, 84, 84);
    q('.fr-t').textContent = r.text; q('.fr-n b').textContent = r.name; q('.fr-n span').textContent = r.area;
    var st = q('.fr-st'), n = Math.max(0, Math.min(5, Math.round(r.stars || 0)));
    st.hidden = !n; st.innerHTML = '<b>' + '★'.repeat(n) + '</b>' + '★'.repeat(5 - n); st.setAttribute('aria-label', n + ' من 5 نجوم');
    box.classList.add('show'); later(hide, 7000);
  };
  box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') held = true; });
  box.addEventListener('pointerleave', function () { held = false; });
  box.addEventListener('focusin', function (e) { held = e.target.matches(':focus-visible'); });
  box.addEventListener('focusout', function () { held = false; });
  q('button').addEventListener('click', function () { closed = true; clearTimeout(timer); box.classList.remove('show'); });
  /* لا تظهر فوق نموذج طلب السعر */
  new IntersectionObserver(function (es) {
    blocked = es[0].isIntersecting;
    if (blocked && box.classList.contains('show')) { held = false; hide(); }
  }, { rootMargin: '-30% 0px -30%' }).observe(quote);
  later(show, 3500);
})();
