/* عبايات مروة — shared demo store: products, cart, shop filters, product page.
   Every design direction uses this file and supplies its own card template. */
(function () {
  const P = (root) => root + 'assets/photos/';

  const COLORS = {
    black: { n: 'أسود', hex: '#141414' },
    blush: { n: 'وردي ناعم', hex: '#e8c4bd' },
    gold: { n: 'ذهبي', hex: '#c9a35b' },
    stone: { n: 'رمادي حجري', hex: '#cfc8c0' },
    taupe: { n: 'بيج داكن', hex: '#a8927b' },
    navy: { n: 'كحلي', hex: '#1f2a4a' },
    beige: { n: 'بيج', hex: '#d9c3a5' },
    white: { n: 'أبيض', hex: '#f6f3ee' },
    caramel: { n: 'كراميل', hex: '#b07a4a' },
    magenta: { n: 'فوشيا', hex: '#b0186c' },
    lilac: { n: 'لافندر', hex: '#b79bb5' },
    silver: { n: 'فضي', hex: '#b9bcc2' },
  };

  const CATS = {
    classic: 'كلاسيك',
    embroidered: 'مطرّزة',
    colored: 'ملوّنة',
    occasion: 'مناسبات',
    daily: 'يومية',
  };

  const SIZES = ['52', '54', '56', '58', '60', '62'];

  // [id, name, photo, price, old price, category, colours, tag, short description, fabric, extra photos, sizes out of stock]
  const RAW = [
    ['lujain', 'عباية لُجين', 'black-blush-open', 489, 0, 'classic', ['black', 'blush'], 'الأكثر طلباً', 'عباية مفتوحة بقصّة مستقيمة، بطانة وردية ناعمة تظهر مع الحركة، وأكمام بثنية خفيفة.', 'كريب ياباني', [], ['62']],
    ['hijaz', 'عباية الحجاز', 'black-gold-trim', 620, 0, 'embroidered', ['black', 'gold'], '', 'شريط مطرّز بنقوش ذهبية على الأطراف والأكمام، مستوحى من نقوش الحجاز القديمة.', 'نِدا فاخر', [], []],
    ['ghaima', 'عباية غيمة', 'stone-hooded', 395, 450, 'daily', ['stone', 'black'], 'خصم', 'عباية بقبعة واسعة ولون حجري هادئ، خفيفة ومريحة لليوم الطويل.', 'كريب خفيف', [], ['52']],
    ['rimal', 'عباية رمال', 'taupe-belted', 445, 0, 'colored', ['taupe', 'beige'], '', 'قصّة مستقيمة بحزام رفيع وأكمام بأزرار، بلون الرمل وقت الغروب.', 'لينن ممزوج', [], []],
    ['najd', 'عباية ليل نجد', 'navy-beige', 510, 0, 'colored', ['navy', 'black'], 'جديد', 'كحلي عميق فوق فستان بيج، للمواعيد اليومية بلمسة أنيقة.', 'كريب كوري', [], []],
    ['najma', 'عباية نجمة', 'black-silver-sleeves', 740, 0, 'occasion', ['black', 'silver'], 'جديد', 'أكمام واسعة مطرّزة بخيوط فضية وكريستال، تلمع بهدوء تحت الضوء.', 'حرير صناعي مطفي', ['detail-pearls'], ['54']],
    ['warda', 'عباية وردة', 'blush-embroidered', 560, 0, 'colored', ['blush', 'beige'], '', 'وردي ترابي بكسرات طويلة وتطريز بنفس اللون، مع حزام قابل للفك.', 'شيفون مبطّن', [], []],
    ['lulua', 'عباية لؤلؤة', 'black-white-embroidered', 690, 0, 'embroidered', ['black', 'white'], '', 'أسود مع حافة بيضاء وتطريز يدوي يمتد على الكتف والصدر.', 'نِدا فاخر', [], []],
    ['yasmin', 'عباية ياسمين', 'black-floral-beige', 720, 0, 'embroidered', ['black', 'beige'], 'الأكثر طلباً', 'زهور ياسمين مطرّزة بالخرز تنساب على الطرف، وبطانة بيج دافئة.', 'كريب ياباني', ['detail-floral-lace'], []],
    ['asas', 'عباية الأساس', 'black-classic', 299, 0, 'classic', ['black'], '', 'العباية السوداء اللي ما تستغنين عنها: قصّة واسعة، خامة ما تتجعّد، وجيوب جانبية.', 'كريب ياباني', [], []],
    ['dantel', 'عباية دانتيل', 'black-white-lace', 650, 0, 'embroidered', ['black', 'white'], '', 'دانتيل أبيض مرسوم على كمّ واحد، تفصيل غير متماثل لإطلالة مختلفة.', 'نِدا مع دانتيل', [], ['60', '62']],
    ['maha', 'عباية مها', 'black-beige-cuff', 430, 0, 'classic', ['black', 'beige'], '', 'حافة بيج من الأمام وأساور عريضة، بسيطة وتنفع لكل يوم.', 'كريب كوري', [], []],
    ['bayad', 'عباية بياض', 'white-classic', 350, 0, 'daily', ['white'], '', 'عباية بيضاء واسعة للعمرة والصلاة والسفر، خامة تتنفّس.', 'قطن ممزوج', [], []],
    ['caramel', 'عباية كراميل', 'black-floral-caramel', 680, 760, 'occasion', ['black', 'caramel'], 'خصم', 'بطانة بلون الكراميل وتطريز ألوان خريفية على الجانب.', 'حرير صناعي', [], []],
    ['satan', 'عباية ساتان', 'black-satin-panels', 540, 0, 'classic', ['black'], '', 'قصّات ساتان مائلة على قماش مطفي، لعبة خامات بلون واحد.', 'كريب مع ساتان', [], []],
    ['karaz', 'عباية زهرة الكرز', 'black-pink-accents', 610, 0, 'embroidered', ['black', 'blush'], 'جديد', 'غصن كرز مطرّز بالخرز وبطانة وردية من الداخل.', 'كريب ياباني', [], []],
    ['sadu', 'عباية سدو', 'black-gold-sadu', 890, 0, 'occasion', ['black', 'gold'], 'إصدار محدود', 'نقوش السدو النجدية بخيوط ذهبية، قطعة للمناسبات الكبيرة.', 'كريب ثقيل', [], ['52', '54']],
    ['bisht', 'عباية بشت لامعة', 'black-sparkle-bisht', 575, 0, 'occasion', ['black', 'silver'], '', 'قصّة البشت الواسعة مع خطوط لامعة على الأكمام.', 'حرير صناعي مطفي', [], []],
    ['fuchsia', 'قفطان فوشيا', 'magenta-kaftan', 520, 0, 'colored', ['magenta'], '', 'قفطان ساتان بلون فوشيا وتطريز ناعم على الصدر، للعيد والجمعات.', 'ساتان', [], []],
    ['lavender', 'عباية لافندر', 'lilac-v', 410, 0, 'colored', ['lilac'], '', 'لافندر هادئ بياقة V وجيوب أمامية، خفيفة للصيف.', 'كريب خفيف', [], []],
  ];

  const ROOT = (document.currentScript && document.currentScript.dataset.root) || '../';

  const products = RAW.map((r, i) => ({
    id: r[0], name: r[1], photo: P(ROOT) + r[2] + '.jpg', price: r[3], old: r[4], cat: r[5],
    colors: r[6], tag: r[7], desc: r[8], fabric: r[9],
    gallery: [r[2]].concat(r[10]).map((f) => P(ROOT) + f + '.jpg'),
    soldOut: r[11], order: i,
  }));

  const money = (n) => `${Number(n).toLocaleString('en-US')} <span class="cur">ر.س</span>`;
  const get = (id) => products.find((p) => p.id === id);
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- cart (localStorage, demo only) ---------- */
  const KEY = 'marwa-demo-cart';
  const cartItems = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const cartCount = () => cartItems().reduce((s, i) => s + i.qty, 0);
  function paintCart() { qsa('[data-cart-count]').forEach((el) => { const n = cartCount(); el.textContent = n; el.hidden = n === 0; }); }
  function add(item) {
    const items = cartItems();
    const same = items.find((i) => i.id === item.id && i.size === item.size && i.color === item.color);
    if (same) same.qty += item.qty; else items.push(item);
    localStorage.setItem(KEY, JSON.stringify(items));
    paintCart();
    qsa('[data-cart-count]').forEach((el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  }

  function toast(html) {
    let t = qs('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = html;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    const els = qsa('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((e, i) => { e.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(e); });
  }

  function grid(el, list, card) {
    el.innerHTML = list.map((p) => card(p)).join('');
    reveal();
  }

  const swatch = (c) => `<span class="sw" style="--c:${COLORS[c].hex}" title="${COLORS[c].n}"></span>`;

  /* ---------- shop page ---------- */
  function initShop({ card }) {
    const gridEl = qs('[data-shop-grid]');
    const countEls = qsa('[data-shop-count]');
    const params = new URLSearchParams(location.search);
    const state = { cat: params.get('cat') || 'all', color: 'all', size: 'all', sort: 'featured', max: 1000 };

    // build filter controls that the page asks for
    qsa('[data-build="cats"]').forEach((el) => {
      el.innerHTML = `<button type="button" data-f="cat" data-v="all">الكل</button>` +
        Object.entries(CATS).map(([k, v]) => `<button type="button" data-f="cat" data-v="${k}">${v}</button>`).join('');
    });
    qsa('[data-build="colors"]').forEach((el) => {
      const used = [...new Set(products.flatMap((p) => p.colors))];
      el.innerHTML = `<button type="button" data-f="color" data-v="all" class="sw-all">الكل</button>` +
        used.map((c) => `<button type="button" data-f="color" data-v="${c}" title="${COLORS[c].n}" aria-label="${COLORS[c].n}">${swatch(c)}</button>`).join('');
    });
    qsa('[data-build="sizes"]').forEach((el) => {
      el.innerHTML = `<button type="button" data-f="size" data-v="all">الكل</button>` +
        SIZES.map((s) => `<button type="button" data-f="size" data-v="${s}">${s}</button>`).join('');
    });

    function apply() {
      let list = products.filter((p) =>
        (state.cat === 'all' || p.cat === state.cat) &&
        (state.color === 'all' || p.colors.includes(state.color)) &&
        (state.size === 'all' || !p.soldOut.includes(state.size)) &&
        p.price <= state.max);
      if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
      if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
      if (state.sort === 'new') list.sort((a, b) => (b.tag === 'جديد') - (a.tag === 'جديد'));
      grid(gridEl, list, card);
      if (!list.length) gridEl.innerHTML = '<p class="empty">ما فيه عبايات بهذي الاختيارات، جرّبي تغيّرين الفلتر.</p>';
      countEls.forEach((c) => { c.textContent = list.length; });
      qsa('[data-f]').forEach((b) => b.classList.toggle('on', state[b.dataset.f] === b.dataset.v));
      qsa('[data-shop-title]').forEach((t) => { t.textContent = state.cat === 'all' ? 'كل العبايات' : 'عبايات ' + CATS[state.cat]; });
    }
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      state[b.dataset.f] = b.dataset.v;
      apply();
    });
    qsa('[data-sort]').forEach((s) => s.addEventListener('change', () => { state.sort = s.value; apply(); }));
    qsa('[data-max]').forEach((r) => {
      const out = qs('[data-max-out]');
      const upd = () => { state.max = +r.value; if (out) out.innerHTML = money(r.value); apply(); };
      r.addEventListener('input', upd);
      if (out) out.innerHTML = money(r.value);
    });
    qsa('[data-filters-toggle]').forEach((b) => b.addEventListener('click', () => document.body.classList.toggle('filters-open')));
    apply();
  }

  /* ---------- product page ---------- */
  function initProduct({ card, relatedCount = 4 }) {
    const p = get(new URLSearchParams(location.search).get('id')) || products[8];
    document.title = p.name + ' — عبايات مروة';
    const set = (k, v) => qsa(`[data-p="${k}"]`).forEach((el) => { el.innerHTML = v; });
    set('name', p.name);
    set('price', money(p.price));
    set('old', p.old ? money(p.old) : '');
    set('save', p.old ? `وفّري ${Math.round((1 - p.price / p.old) * 100)}٪` : '');
    set('desc', p.desc);
    set('fabric', p.fabric);
    set('cat', CATS[p.cat]);
    set('tag', p.tag);
    qsa('[data-p="tag"]').forEach((el) => { el.hidden = !p.tag; });
    qsa('[data-p="cat-link"]').forEach((el) => { el.href = 'shop.html?cat=' + p.cat; el.textContent = CATS[p.cat]; });
    set('tabby', money(Math.ceil(p.price / 4)));

    const main = qs('[data-p-main]');
    // a product with one photo still gets a second, closer view (CSS zooms it)
    const views = p.gallery.length > 1 ? p.gallery.map((src) => ({ src, zoom: false })) : [{ src: p.gallery[0], zoom: false }, { src: p.gallery[0], zoom: true }];
    function show(i) {
      main.src = views[i].src; main.alt = p.name;
      main.classList.toggle('zoomed', views[i].zoom);
      qsa('[data-p-thumbs] button').forEach((b, j) => b.classList.toggle('on', i === j));
    }
    const thumbs = qs('[data-p-thumbs]');
    if (thumbs) {
      thumbs.innerHTML = views.map((v, i) => `<button type="button" aria-label="صورة ${i + 1}"><img src="${v.src}" alt="" class="${v.zoom ? 'zoomed' : ''}"></button>`).join('');
      qsa('button', thumbs).forEach((b, i) => b.addEventListener('click', () => show(i)));
    }
    show(0);

    const st = { color: p.colors[0], size: null, qty: 1 };
    const colorsEl = qs('[data-p-colors]');
    const colorName = qs('[data-p-color-name]');
    if (colorsEl) {
      colorsEl.innerHTML = p.colors.map((c) => `<button type="button" data-c="${c}" aria-label="${COLORS[c].n}">${swatch(c)}</button>`).join('');
      const pick = (c) => { st.color = c; qsa('button', colorsEl).forEach((b) => b.classList.toggle('on', b.dataset.c === c)); if (colorName) colorName.textContent = COLORS[c].n; };
      qsa('button', colorsEl).forEach((b) => b.addEventListener('click', () => pick(b.dataset.c)));
      pick(st.color);
    }
    const sizesEl = qs('[data-p-sizes]');
    if (sizesEl) {
      sizesEl.innerHTML = SIZES.map((s) => `<button type="button" data-s="${s}" ${p.soldOut.includes(s) ? 'disabled title="نفد"' : ''}>${s}</button>`).join('');
      qsa('button', sizesEl).forEach((b) => b.addEventListener('click', () => {
        st.size = b.dataset.s;
        qsa('button', sizesEl).forEach((x) => x.classList.toggle('on', x === b));
        sizesEl.classList.remove('need');
      }));
    }
    const qtyOut = qs('[data-p-qty]');
    qsa('[data-qty]').forEach((b) => b.addEventListener('click', () => {
      st.qty = Math.max(1, Math.min(9, st.qty + +b.dataset.qty));
      if (qtyOut) qtyOut.textContent = st.qty;
    }));
    qsa('[data-p-add]').forEach((b) => b.addEventListener('click', () => {
      if (!st.size) {
        sizesEl.classList.remove('need'); void sizesEl.offsetWidth; sizesEl.classList.add('need');
        toast('اختاري المقاس أول، من فضلك');
        return;
      }
      add({ id: p.id, size: st.size, color: st.color, qty: st.qty });
      toast(`أُضيفت <b>${p.name}</b> للسلة · مقاس ${st.size} · ${COLORS[st.color].n}`);
    }));
    const rel = qs('[data-p-related]');
    if (rel) grid(rel, products.filter((x) => x.id !== p.id && (x.cat === p.cat || x.colors.some((c) => p.colors.includes(c)))).slice(0, relatedCount), card);
  }

  /* ---------- home helpers ---------- */
  function pick(ids) { return ids.map(get).filter(Boolean); }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.Icon) qsa('[data-icon]').forEach((el) => { el.outerHTML = Icon[el.dataset.icon](+el.dataset.w || 1.4); });
    paintCart();
    reveal();
    // header shadow on scroll
    const h = qs('[data-header]');
    if (h) { const f = () => h.classList.toggle('scrolled', scrollY > 10); addEventListener('scroll', f, { passive: true }); f(); }
    qsa('[data-menu-toggle]').forEach((b) => b.addEventListener('click', () => document.body.classList.toggle('menu-open')));
    qsa('[data-newsletter]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); f.reset(); toast('شكراً! هذي نسخة تجريبية، ما تم حفظ البريد.'); }));
  });

  window.Store = { products, COLORS, CATS, SIZES, money, get, pick, add, toast, reveal, grid, swatch, initShop, initProduct, cartCount };
})();
