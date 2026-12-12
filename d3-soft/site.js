/* Direction 3 — "ورد" (soft feminine): header, footer, logo and product card. */
window.D = (function () {
  const rose = (c = 'currentColor', cls = '') => `
  <svg class="rose ${cls}" viewBox="0 0 80 84" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M40 23c8 0 14 5.5 14 12.5S48 47 40 47s-13-5-13-11 5-10 11-10 9 3.6 9 8-3.2 7-7 7-6-2.6-6-6 2-4.6 4.6-4.6"/>
    <path d="M25 31c-4 11 2.5 22 15 22s19-11 15-22"/>
    <path d="M28 22c3-5 7-7 12-7s9 2 12 7"/>
    <path d="M40 53v26"/>
    <path d="M40 67c-7-1-12-5.5-13.5-11.5 7 .3 12.3 4.6 13.5 11.5z" fill="${c}"/>
    <path d="M40 72c5-.6 9-3.7 10.5-8-5 .1-9 3-10.5 8z" fill="${c}"/>
  </svg>`;

  const wordmark = () => `<span class="wordmark"><small>عبايات</small><b>مروة</b></span>`;
  const logo = (c) => `<span class="logo">${rose(c)}${wordmark()}</span>`;

  // round stamp with the name on a circle — used on the brand page and the footer
  const stamp = (c = 'currentColor', id = 's' + Math.random().toString(36).slice(2, 7)) => `
  <svg class="stamp" viewBox="0 0 200 200" aria-hidden="true">
    <defs><path id="${id}" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0"/></defs>
    <circle cx="100" cy="100" r="96" fill="none" stroke="${c}" stroke-width="1"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="${c}" stroke-width="1" stroke-dasharray="2 5"/>
    <text font-family="'El Messiri', serif" font-size="17" fill="${c}" letter-spacing="1"><textPath href="#${id}">عبايات مروة ✿ صُنعت بحب في الرياض ✿ عبايات مروة ✿ صُنعت بحب في الرياض ✿</textPath></text>
    <g transform="translate(70 66) scale(.75)">${rose(c).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>
  </svg>`;

  const nav = [['index.html', 'الرئيسية'], ['shop.html', 'المتجر'], ['shop.html?cat=colored', 'الألوان الناعمة'], ['shop.html?cat=embroidered', 'المطرّزة'], ['brand.html', 'الهوية']];

  function header() {
    const here = location.pathname.split('/').pop() || 'index.html';
    return `
    <div class="demo-bar">نموذج تصميم ٣ من ٤: «ورد» · نسخة تجريبية للعرض فقط <a href="../index.html">كل النماذج</a></div>
    <div class="announce">✿ هديتك علينا: طرحة مجانية مع كل عباية هذا الأسبوع ✿</div>
    <header class="hdr" data-header>
      <a href="index.html" class="brand" aria-label="عبايات مروة — الرئيسية">${logo()}</a>
      <nav class="nav" aria-label="الرئيسية">${nav.map(([h, t]) => `<a href="${h}" class="${h === here ? 'on' : ''}">${t}</a>`).join('')}</nav>
      <div class="tools">
        <button class="icon-btn" aria-label="بحث">${Icon.search(1.6)}</button>
        <button class="icon-btn only-d" aria-label="المفضلة">${Icon.heart(1.6)}</button>
        <a class="icon-btn cart" href="#" aria-label="السلة" onclick="Store.toast('السلة تجريبية في هذا النموذج 🌸');return false">${Icon.bag(1.6)}<b data-cart-count hidden>0</b></a>
        <button class="icon-btn only-m" data-menu-toggle aria-label="القائمة">${Icon.menu(1.6)}</button>
      </div>
    </header>`;
  }

  function footer() {
    return `
    <section class="perks wrap">
      <div><span class="pi">${Icon.truck(1.5)}</span><b>توصيل لباب البيت</b><small>٢–٤ أيام · مجاني فوق ٣٠٠ ر.س</small></div>
      <div><span class="pi">${Icon.swap(1.5)}</span><b>استبدال بدون تعقيد</b><small>خلال ٧ أيام</small></div>
      <div><span class="pi">${Icon.heart(1.5)}</span><b>تغليف هدية</b><small>مع بطاقة بخط اليد</small></div>
      <div><span class="pi">${Icon.shield(1.5)}</span><b>ادفعي براحتك</b><small>مدى · Apple Pay · تابي · تمارا</small></div>
    </section>
    <footer class="ftr">
      <div class="wrap ftr-in">
        <div class="ftr-brand">${logo()}<p>نصمّم عبايات ناعمة تشبهك، بألوان الورد والغروب، ونغلّفها كأنها هدية لأن كل طلب هو فعلاً هدية.</p></div>
        <div><h5>تسوّقي</h5><a href="shop.html">كل العبايات</a><a href="shop.html?cat=colored">الألوان الناعمة</a><a href="shop.html?cat=embroidered">المطرّزة</a><a href="shop.html?cat=occasion">المناسبات</a></div>
        <div><h5>نساعدك</h5><a href="#">دليل المقاسات</a><a href="#">تتبّع الطلب</a><a href="#">الاستبدال</a><a href="#">كلّمينا واتساب</a></div>
        <form class="news" data-newsletter><h5>رسائل وردية 💌</h5><p>عروض خاصة وأول نظرة على الجديد، مرة بالأسبوع بس.</p><div><input type="email" required placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني"><button>اشتركي</button></div></form>
      </div>
      <p class="copy">© ٢٠٢٦ عبايات مروة · نموذج تصميم تجريبي · الصور من Unsplash</p>
    </footer>`;
  }

  const stars = (n) => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
  const card = (p) => {
    const rating = 4 + ((p.order * 7) % 10 > 3 ? 1 : 0);
    const reviews = 12 + ((p.order * 37) % 140);
    return `
    <a class="card reveal" href="product.html?id=${p.id}">
      <span class="card-img">
        <img src="${p.photo}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<em class="tag">${p.tag}</em>` : ''}
        <span class="fav" role="button" aria-label="أضيفي للمفضلة" onclick="event.preventDefault();this.classList.toggle('on');Store.toast(this.classList.contains('on')?'أُضيفت للمفضلة 💗':'أُزيلت من المفضلة')">${Icon.heart(1.8)}</span>
      </span>
      <span class="card-body">
        <span class="card-name">${p.name}</span>
        <span class="card-rate"><i>${stars(rating)}</i> (${reviews})</span>
        <span class="card-foot"><span class="card-price">${Store.money(p.price)}${p.old ? ` <s>${Store.money(p.old)}</s>` : ''}</span><span class="sws">${p.colors.map(Store.swatch).join('')}</span></span>
      </span>
    </a>`;
  };

  const h = document.querySelector('[data-slot="header"]');
  const f = document.querySelector('[data-slot="footer"]');
  if (h) h.outerHTML = header();
  if (f) f.outerHTML = footer();

  return { rose, wordmark, logo, stamp, card };
})();
