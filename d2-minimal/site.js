/* Direction 2 — "رمل" (modern minimal): header, footer, logo and product card. */
window.D = (function () {
  // the mark: an open abaya seen from the front — an arch with a slit, the head as a dot
  const mark = (c = 'currentColor', cls = '') => `
  <svg class="mark ${cls}" viewBox="0 0 64 100" aria-hidden="true">
    <circle cx="32" cy="13" r="8" fill="${c}"/>
    <path d="M32 27c-15 0-22 11-22 26v44h44V53c0-15-7-26-22-26z" fill="${c}"/>
    <path d="M32 44v53" stroke="var(--bone, #f7f4ef)" stroke-width="3.2"/>
  </svg>`;

  const wordmark = () => `<span class="wordmark"><b>مروة</b><i></i><small>عبايات</small></span>`;
  const logo = (c) => `<span class="logo">${mark(c)}${wordmark()}</span>`;

  const nav = [['shop.html', 'المتجر'], ['shop.html?cat=daily', 'يومية'], ['shop.html?cat=colored', 'ملوّنة'], ['brand.html', 'الهوية']];

  function header() {
    return `
    <div class="demo-bar">نموذج تصميم ٢ من ٤: «رمل» · نسخة تجريبية للعرض فقط <a href="../index.html">كل النماذج</a></div>
    <header class="hdr" data-header>
      <a href="index.html" class="brand" aria-label="عبايات مروة — الرئيسية">${logo()}</a>
      <nav class="nav" aria-label="الرئيسية">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
      <div class="tools">
        <button class="txt-btn only-d">بحث</button>
        <button class="txt-btn only-d">حسابي</button>
        <a class="txt-btn cart" href="#" onclick="Store.toast('السلة تجريبية في هذا النموذج');return false">السلة (<b data-cart-count hidden>0</b><span class="zero">0</span>)</a>
        <button class="icon-btn only-m" data-menu-toggle aria-label="القائمة">${Icon.menu(1.5)}</button>
      </div>
    </header>`;
  }

  function footer() {
    return `
    <footer class="ftr">
      <div class="ftr-top">
        <h2>اشتركي، ووصلك<br>الجديد أول.</h2>
        <form data-newsletter class="news"><input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني"><button aria-label="اشتراك">${Icon.arrow(1.5)}</button></form>
      </div>
      <div class="ftr-cols">
        <div><h5>تسوّقي</h5><a href="shop.html">الكل</a><a href="shop.html?cat=classic">كلاسيك</a><a href="shop.html?cat=daily">يومية</a><a href="shop.html?cat=colored">ملوّنة</a></div>
        <div><h5>مساعدة</h5><a href="#">المقاسات</a><a href="#">الشحن</a><a href="#">الاستبدال</a><a href="#">الأسئلة الشائعة</a></div>
        <div><h5>تابعينا</h5><a href="#">إنستقرام</a><a href="#">سناب شات</a><a href="#">تيك توك</a><a href="#">واتساب</a></div>
        <div><h5>الدفع</h5><p class="pay"><span>مدى</span><span>Apple Pay</span><span>تابي</span><span>تمارا</span><span>فيزا</span></p></div>
      </div>
      <div class="ftr-big" aria-hidden="true">مروة</div>
      <p class="copy"><span>© ٢٠٢٦ عبايات مروة</span><span>نموذج تصميم تجريبي · الصور من Unsplash</span></p>
    </footer>`;
  }

  const card = (p) => `
    <a class="card reveal" href="product.html?id=${p.id}">
      <span class="card-img">
        <img src="${p.photo}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<em class="tag">${p.tag}</em>` : ''}
        <span class="quick" onclick="event.preventDefault();Store.add({id:'${p.id}',size:'56',color:'${p.colors[0]}',qty:1});Store.toast('أُضيفت ${p.name} · مقاس 56')">+ إضافة سريعة · 56</span>
      </span>
      <span class="card-row"><span class="card-name">${p.name}</span><span class="card-price">${Store.money(p.price)}</span></span>
      <span class="card-row sub"><span>${p.fabric}</span><span class="sws">${p.colors.map(Store.swatch).join('')}</span></span>
    </a>`;

  const h = document.querySelector('[data-slot="header"]');
  const f = document.querySelector('[data-slot="footer"]');
  if (h) h.outerHTML = header();
  if (f) f.outerHTML = footer();

  return { mark, wordmark, logo, card };
})();
