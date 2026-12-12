/* Direction 4 — "سدو" (bold heritage): header, footer, logo and product card. */
window.D = (function () {
  // eight-pointed star (two squares) — the khatim — with a square-kufic meem inside
  const star = (fill = 'var(--copper)', ink = 'var(--cream)', cls = '') => `
  <svg class="star ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <rect x="18" y="18" width="64" height="64" fill="${fill}"/>
    <rect x="18" y="18" width="64" height="64" fill="${fill}" transform="rotate(45 50 50)"/>
    <rect x="25" y="25" width="50" height="50" fill="none" stroke="${ink}" stroke-width="1.6" transform="rotate(45 50 50)"/>
    <path d="M44 38h24v24H44zM50 44v12h12V44zM30 55h14v7H30z" fill="${ink}" fill-rule="evenodd"/>
  </svg>`;

  const wordmark = () => `<span class="wordmark"><b>مروة</b><small>عبايات · الرياض</small></span>`;
  const logo = (fill, ink) => `<span class="logo">${star(fill, ink)}${wordmark()}</span>`;

  const nav = [['index.html', 'الرئيسية'], ['shop.html', 'المتجر'], ['shop.html?cat=occasion', 'المناسبات'], ['shop.html?cat=embroidered', 'المطرّزة'], ['brand.html', 'الهوية']];

  function header() {
    const here = location.pathname.split('/').pop() || 'index.html';
    return `
    <div class="demo-bar">نموذج تصميم ٤ من ٤: «سدو» · نسخة تجريبية للعرض فقط <a href="../index.html">كل النماذج</a></div>
    <header class="hdr" data-header>
      <a href="index.html" class="brand" aria-label="عبايات مروة — الرئيسية">${logo()}</a>
      <nav class="nav" aria-label="الرئيسية">${nav.map(([h, t], i) => `<a href="${h}" class="${h === here ? 'on' : ''}"><i>٠${i + 1}</i>${t}</a>`).join('')}</nav>
      <div class="tools">
        <button class="icon-btn" aria-label="بحث">${Icon.search(2)}</button>
        <a class="icon-btn cart" href="#" aria-label="السلة" onclick="Store.toast('السلة تجريبية في هذا النموذج');return false">${Icon.bag(2)}<b data-cart-count hidden>0</b></a>
        <button class="icon-btn only-m" data-menu-toggle aria-label="القائمة">${Icon.menu(2)}</button>
      </div>
    </header>
    <div class="sadu" aria-hidden="true"></div>`;
  }

  function footer() {
    return `
    <div class="sadu" aria-hidden="true"></div>
    <footer class="ftr">
      <div class="wrap ftr-in">
        <div class="ftr-brand">${logo()}<p>من نقوش بيوت الشعر إلى خزانتك. عبايات بروح نجدية، تُخاط في الرياض بخامات مختارة.</p>
          <p class="pay"><span>مدى</span><span>Apple Pay</span><span>تابي</span><span>تمارا</span></p></div>
        <div><h5>المتجر</h5><a href="shop.html">كل العبايات</a><a href="shop.html?cat=occasion">المناسبات</a><a href="shop.html?cat=embroidered">المطرّزة</a><a href="shop.html?cat=classic">الكلاسيك</a></div>
        <div><h5>خدمة العميلات</h5><a href="#">دليل المقاسات</a><a href="#">الشحن · ٢–٤ أيام</a><a href="#">الاستبدال · ٧ أيام</a><a href="#">واتساب</a></div>
        <form class="news" data-newsletter><h5>مجلس مروة</h5><p>انضمي لقائمتنا، وأول من يعرف عن الإصدارات المحدودة.</p><div><input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني"><button>انضمي</button></div></form>
      </div>
      <p class="copy wrap"><span>© ٢٠٢٦ عبايات مروة</span><span>نموذج تصميم تجريبي · الصور من Unsplash</span></p>
    </footer>`;
  }

  const card = (p) => `
    <a class="card reveal" href="product.html?id=${p.id}">
      <span class="card-img">
        <img src="${p.photo}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<em class="tag">${p.tag}</em>` : ''}
      </span>
      <span class="card-body">
        <span class="card-top"><span class="card-cat">${Store.CATS[p.cat]}</span><span class="sws">${p.colors.map(Store.swatch).join('')}</span></span>
        <span class="card-name">${p.name}</span>
        <span class="card-foot"><span class="card-price">${Store.money(p.price)}${p.old ? ` <s>${Store.money(p.old)}</s>` : ''}</span><span class="go">${Icon.arrow(2)}</span></span>
      </span>
    </a>`;

  const h = document.querySelector('[data-slot="header"]');
  const f = document.querySelector('[data-slot="footer"]');
  if (h) h.outerHTML = header();
  if (f) f.outerHTML = footer();

  return { star, wordmark, logo, card };
})();
