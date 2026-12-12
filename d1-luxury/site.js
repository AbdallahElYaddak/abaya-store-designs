/* Direction 1 — "ليل وذهب" (classic luxury): header, footer, logo and product card. */
window.D = (function () {
  const G = 'var(--gold)';
  const emblem = (c = G, cls = '') => `
  <svg class="emblem ${cls}" viewBox="0 0 120 162" aria-hidden="true">
    <path d="M10 158V72a50 50 0 0 1 100 0v86z" fill="none" stroke="${c}" stroke-width="1.6"/>
    <path d="M18 150V72a42 42 0 0 1 84 0v78z" fill="none" stroke="${c}" stroke-width=".7"/>
    <path d="M60 2l6 9-6 9-6-9z" fill="${c}"/>
    <path d="M38 150h44" stroke="${c}" stroke-width=".7"/>
    <circle cx="60" cy="150" r="2.4" fill="${c}"/>
    <text x="60" y="128" text-anchor="middle" font-family="'Aref Ruqaa', serif" font-size="84" fill="${c}">م</text>
  </svg>`;

  const wordmark = (c = 'currentColor') => `
  <span class="wordmark" style="color:${c}">
    <span class="wm-ar">عبايات مروة</span>
    <span class="wm-en">MARWA&nbsp;ABAYAS</span>
  </span>`;

  const logo = (c) => `<span class="logo">${emblem(c)}${wordmark()}</span>`;

  const nav = [
    ['index.html', 'الرئيسية'], ['shop.html', 'المتجر'], ['shop.html?cat=occasion', 'المناسبات'],
    ['shop.html?cat=embroidered', 'المطرّزة'], ['brand.html', 'الهوية'],
  ];

  function header() {
    const here = location.pathname.split('/').pop() || 'index.html';
    return `
    <div class="demo-bar">نموذج تصميم ١ من ٤: «ليل وذهب» · نسخة تجريبية للعرض فقط <a href="../index.html">كل النماذج</a></div>
    <div class="announce"><div class="track"><span>شحن مجاني داخل المملكة للطلبات فوق ٣٠٠ ر.س</span><span>✦</span><span>قسّمي فاتورتك على ٤ دفعات مع تابي وتمارا</span><span>✦</span><span>استبدال خلال ٧ أيام</span><span>✦</span><span>شحن مجاني داخل المملكة للطلبات فوق ٣٠٠ ر.س</span><span>✦</span><span>قسّمي فاتورتك على ٤ دفعات مع تابي وتمارا</span><span>✦</span><span>استبدال خلال ٧ أيام</span><span>✦</span></div></div>
    <header class="hdr" data-header>
      <button class="icon-btn only-m" data-menu-toggle aria-label="القائمة">${Icon.menu(1.3)}</button>
      <nav class="nav" aria-label="الرئيسية">${nav.map(([h, t]) => `<a href="${h}" class="${h === here ? 'on' : ''}">${t}</a>`).join('')}</nav>
      <a href="index.html" class="brand" aria-label="عبايات مروة — الرئيسية">${logo()}</a>
      <div class="tools">
        <button class="icon-btn" aria-label="بحث">${Icon.search(1.3)}</button>
        <button class="icon-btn only-d" aria-label="حسابي">${Icon.user(1.3)}</button>
        <a class="icon-btn cart" href="#" aria-label="السلة" onclick="Store.toast('السلة تجريبية في هذا النموذج');return false">${Icon.bag(1.3)}<b data-cart-count hidden>0</b></a>
      </div>
    </header>`;
  }

  function footer() {
    return `
    <section class="services">
      <div>${Icon.truck(1.2)}<h4>شحن لكل مدن المملكة</h4><p>توصيل خلال ٢–٤ أيام عمل، ومجاني فوق ٣٠٠ ر.س</p></div>
      <div>${Icon.ruler(1.2)}<h4>تفصيل على طولك</h4><p>من ٥٢ إلى ٦٢، وتعديل الطول مجاناً</p></div>
      <div>${Icon.swap(1.2)}<h4>استبدال سهل</h4><p>خلال ٧ أيام من الاستلام</p></div>
      <div>${Icon.shield(1.2)}<h4>دفع آمن</h4><p class="pay"><span>مدى</span><span>Apple Pay</span><span>تابي</span><span>تمارا</span></p></div>
    </section>
    <footer class="ftr">
      <div class="ftr-brand">${emblem(G, 'lg')}<p>عبايات تُفصَّل في الرياض بخامات مختارة وتطريز يدوي، لكل لحظة تستاهل حضورك.</p></div>
      <div><h5>تسوّقي</h5><a href="shop.html">كل العبايات</a><a href="shop.html?cat=occasion">المناسبات</a><a href="shop.html?cat=embroidered">المطرّزة</a><a href="shop.html?cat=classic">الكلاسيك</a></div>
      <div><h5>المساعدة</h5><a href="#">دليل المقاسات</a><a href="#">الشحن والتوصيل</a><a href="#">الاستبدال والاسترجاع</a><a href="#">تواصلي معنا</a></div>
      <form class="news" data-newsletter><h5>القائمة الخاصة</h5><p>أول من تعرف عن المجموعات الجديدة.</p><div><input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني"><button>اشتركي</button></div></form>
      <p class="copy">© ٢٠٢٦ عبايات مروة · نموذج تصميم تجريبي · الصور من Unsplash</p>
    </footer>`;
  }

  const card = (p) => `
    <a class="card reveal" href="product.html?id=${p.id}">
      <span class="card-img">
        <img src="${p.photo}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<em class="tag">${p.tag}</em>` : ''}
        <span class="card-cta">عرض القطعة</span>
      </span>
      <span class="card-body">
        <span class="card-cat">${Store.CATS[p.cat]}</span>
        <span class="card-name">${p.name}</span>
        <span class="card-price">${Store.money(p.price)}${p.old ? ` <s>${Store.money(p.old)}</s>` : ''}</span>
      </span>
    </a>`;

  // scripts sit at the end of <body>, so the slots already exist
  const h = document.querySelector('[data-slot="header"]');
  const f = document.querySelector('[data-slot="footer"]');
  if (h) h.outerHTML = header();
  if (f) f.outerHTML = footer();

  return { emblem, wordmark, logo, card };
})();
