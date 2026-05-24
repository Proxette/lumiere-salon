(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ============== DATA ============== */
  const SERVICES = [
    { key: 'cut',   title: 'Стрижки',     desc: 'Женские, мужские, детские. С&nbsp;учётом формы лица и&nbsp;текстуры волос.',  price: '2 500 ₽',  icon: 'cut' },
    { key: 'color', title: 'Окрашивание', desc: 'Балаяж, аиртач, шатуш, тон-в-тон. Только щадящие красители.',                 price: '6 800 ₽',  icon: 'drop' },
    { key: 'care',  title: 'Уход',        desc: 'Olaplex, ботокс, кератин, нанопластика. Восстановление после осветлений.',     price: '4 200 ₽',  icon: 'leaf' },
    { key: 'style', title: 'Укладки',     desc: 'Голливудские локоны, гладкие, вечерние и&nbsp;свадебные причёски.',           price: '2 800 ₽',  icon: 'wave' },
    { key: 'brow',  title: 'Брови',       desc: 'Архитектура, окрашивание краской или хной, ламинирование, долговременная.',   price: '1 800 ₽',  icon: 'brow' },
    { key: 'nails', title: 'Маникюр',     desc: 'Аппаратный, комбинированный, покрытие гель-лаком, дизайн, уход за&nbsp;кожей.', price: '2 400 ₽',  icon: 'nail' }
  ];

  const ICONS = {
    cut:  '<path d="M6 4l9 14M18 4L9 18M5 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm14 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>',
    drop: '<path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11z"/>',
    leaf: '<path d="M4 20c0-8 7-15 16-16-1 9-8 16-16 16zM4 20l8-8"/>',
    wave: '<path d="M3 12c3-4 6-4 9 0s6 4 9 0M3 17c3-4 6-4 9 0s6 4 9 0"/>',
    brow: '<path d="M3 12c4-4 14-4 18 0M5 14c3-2 11-2 14 0"/>',
    nail: '<path d="M9 3h6a2 2 0 0 1 2 2v9a5 5 0 0 1-10 0V5a2 2 0 0 1 2-2zm0 13h6"/>'
  };

  const MASTERS = [
    { name: 'Алина Серова',     spec: 'Colorist · Senior',  exp: '12 лет', img: '1494790108377-be9c29b29330', social: 'alina_color' },
    { name: 'Мария Войтенко',   spec: 'Stylist · Top',      exp: '9 лет',  img: '1573496359142-b8d87734a5a2', social: 'maria_cuts' },
    { name: 'Дарья Лебедева',   spec: 'Brow & Lash',        exp: '7 лет',  img: '1438761681033-6461ffad8d80', social: 'darya_brows' },
    { name: 'Ника Хаджиева',    spec: 'Nail-master',        exp: '8 лет',  img: '1580489944761-15a19d654956', social: 'nika_nails' }
  ];

  const GALLERY = [
    { id: '1605497788044-5a32c7078486', cat: 'color' },
    { id: '1522337360788-8b13dee7a37e', cat: 'cut' },
    { id: '1571442463800-1337d7af9d2f', cat: 'style' },
    { id: '1546877625-cb8c71916608',    cat: 'nails' },
    { id: '1635368255657-2ec5d1c0d80b', cat: 'color' },
    { id: '1604654894610-df63bc536371', cat: 'brow' },
    { id: '1487412720507-e7ab37603c6f', cat: 'color' },
    { id: '1519699047748-de8e457a634e', cat: 'cut' },
    { id: '1521590832167-7bcbfaa6381f', cat: 'care' },
    { id: '1580618672591-eb180b1a973f', cat: 'style' },
    { id: '1633681926022-84c23e8cb2d6', cat: 'cut' },
    { id: '1599842057874-37393e9342df', cat: 'nails' },
    { id: '1559599101-f09722fb4948',    cat: 'color' },
    { id: '1562322140-8baeececf3df',    cat: 'style' },
    { id: '1492106087820-71f1a00d2b11', cat: 'brow' }
  ];

  const REVIEWS = [
    { name: 'Екатерина М.',  src: 'Яндекс', stars: 5, text: 'Хожу к&nbsp;Алине третий год — лучший колорист, у&nbsp;которого я&nbsp;была. Аккуратно, бережно, цвет держится месяцами. Атмосфера в&nbsp;салоне камерная, без суеты.' },
    { name: 'Ольга К.',      src: 'Google', stars: 5, text: 'Сделала ботокс волос у&nbsp;Марии — волосы как новые. Отдельное спасибо администратору Юле за&nbsp;капучино и&nbsp;внимание. Цены адекватные качеству.' },
    { name: 'Анна П.',       src: '2GIS',   stars: 5, text: 'Делаю брови у&nbsp;Даши с&nbsp;открытия салона. Это любовь. Подбирает форму идеально под лицо, никаких «удивлённых» бровей.' },
    { name: 'Светлана Д.',   src: 'Яндекс', stars: 5, text: 'Маникюр у&nbsp;Ники — это медитация. Аппаратная техника, никакой боли, держится 3,5&nbsp;недели. Записываюсь сразу на&nbsp;следующий визит.' },
    { name: 'Маргарита В.',  src: 'Google', stars: 5, text: 'Зашла случайно перед свиданием — сделали голливудскую укладку за&nbsp;40&nbsp;минут. Чувствовала себя королевой весь вечер.' },
    { name: 'Алёна Т.',      src: 'Яндекс', stars: 5, text: 'Сделали окрашивание после неудачного опыта в&nbsp;другом салоне. Восстановили волосы Olaplex, выровняли цвет. Профессионалы.' }
  ];

  const unsplash = (id, { w = 800, fm = 'webp', q = 75 } = {}) =>
    `https://images.unsplash.com/photo-${id}?w=${w}&fm=${fm}&q=${q}`;

  const sset = (id, fm, ws) => ws.map(w => `${unsplash(id, { w, fm })} ${w}w`).join(', ');

  /* ============== RENDER SERVICES ============== */
  function renderServices() {
    const root = $('#servicesGrid');
    if (!root) return;
    root.innerHTML = SERVICES.map(s => `
      <article class="service-card">
        <div class="service-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ICONS[s.icon]}</svg>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <div class="service-price"><small>от</small>${s.price}</div>
      </article>
    `).join('');

    // also populate booking widget select
    const sel = $('#wsService');
    if (sel) {
      sel.innerHTML = SERVICES.map(s =>
        `<option value="${s.key}">${s.title.replace(/&nbsp;/g, ' ')} · от ${s.price}</option>`
      ).join('');
    }
  }

  /* ============== RENDER MASTERS ============== */
  function renderMasters() {
    const root = $('#mastersGrid');
    if (!root) return;
    const widths = [400, 800];
    root.innerHTML = MASTERS.map(m => `
      <article class="master">
        <div class="master-photo">
          <picture>
            <source type="image/avif" srcset="${sset(m.img, 'avif', widths)}" sizes="(max-width: 680px) 50vw, 22vw">
            <source type="image/webp" srcset="${sset(m.img, 'webp', widths)}" sizes="(max-width: 680px) 50vw, 22vw">
            <img src="${unsplash(m.img, { w: 600, fm: 'jpg', q: 80 })}" alt="${m.name}" loading="lazy" decoding="async">
          </picture>
        </div>
        <div class="master-body">
          <h3>${m.name}</h3>
          <p class="master-spec">${m.spec}</p>
          <div class="master-meta">
            <span>Опыт ${m.exp}</span>
            <a href="https://instagram.com/${m.social}" target="_blank" rel="noopener">@${m.social}</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ============== RENDER GALLERY ============== */
  function renderGallery() {
    const root = $('#masonry');
    if (!root) return;
    const widths = [400, 800, 1200];
    const sizes = '(max-width: 680px) 100vw, (max-width: 1100px) 50vw, 33vw';
    root.innerHTML = GALLERY.map((g, i) => `
      <figure data-cat="${g.cat}" style="animation-delay:${(i % 6) * 70}ms">
        <picture>
          <source type="image/avif" srcset="${sset(g.id, 'avif', widths)}" sizes="${sizes}">
          <source type="image/webp" srcset="${sset(g.id, 'webp', widths)}" sizes="${sizes}">
          <img src="${unsplash(g.id, { w: 800, fm: 'jpg', q: 80 })}" alt="Работа мастера салона LUMIÈRE" loading="lazy" decoding="async">
        </picture>
      </figure>
    `).join('');
  }

  /* ============== FILTERS ============== */
  function initFilters() {
    const buttons = $$('#filters .filter');
    buttons.forEach(btn => btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      buttons.forEach(b => b.classList.toggle('is-active', b === btn));
      $$('#masonry figure').forEach(fig => {
        fig.classList.toggle('is-hidden', !(f === 'all' || fig.dataset.cat === f));
      });
    }));
  }

  /* ============== RENDER REVIEWS ============== */
  function renderReviews() {
    const root = $('#reviewsGrid');
    if (!root) return;
    root.innerHTML = REVIEWS.map(r => `
      <article class="review">
        <div class="review-stars">${'★'.repeat(r.stars)}</div>
        <p class="review-text">${r.text}</p>
        <div class="review-foot">
          <div class="review-avatar">${r.name.charAt(0)}</div>
          <div class="review-meta">
            <strong>${r.name}</strong>
            <span>${r.src}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ============== BEFORE / AFTER ============== */
  function initBA() {
    $$('[data-ba]').forEach(card => {
      const after  = $('.ba-after', card);
      const handle = $('.ba-handle', card);
      let dragging = false;

      const setPos = clientX => {
        const r = card.getBoundingClientRect();
        let pct = ((clientX - r.left) / r.width) * 100;
        pct = Math.max(0, Math.min(100, pct));
        after.style.clipPath = `inset(0 0 0 ${pct}%)`;
        handle.style.left = pct + '%';
      };

      const start = e => { dragging = true; setPos(getX(e)); };
      const move  = e => { if (dragging) setPos(getX(e)); };
      const stop  = () => { dragging = false; };
      const getX  = e => e.touches ? e.touches[0].clientX : e.clientX;

      card.addEventListener('mousedown', start);
      card.addEventListener('touchstart', start, { passive: true });
      window.addEventListener('mousemove', move);
      window.addEventListener('touchmove', move, { passive: true });
      window.addEventListener('mouseup', stop);
      window.addEventListener('touchend', stop);
    });
  }

  /* ============== HEADER + BURGER ============== */
  function initHeader() {
    const header = $('.site-header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = $('.burger');
    const nav = $('.nav');
    if (!burger || !nav) return;
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', e => {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============== BOOKING WIDGET ============== */
  function initBooking() {
    const date = $('#wsDate');
    if (date) date.min = new Date().toISOString().slice(0, 10);

    const tabs = $$('.ws-tab');
    tabs.forEach(t => t.addEventListener('click', () => {
      tabs.forEach(x => x.classList.toggle('is-active', x === t));
    }));

    const submit = $('#wsSubmit');
    const ok = $('#wsOk');
    if (submit) submit.addEventListener('click', e => {
      e.preventDefault();
      const inputs = $$('.widget-skeleton .ws-input');
      const valid = inputs.every(i => i.value.trim().length > 0);
      if (!valid) {
        inputs.forEach(i => { if (!i.value.trim()) i.style.borderColor = '#E8C5C0'; });
        return;
      }
      ok.hidden = false;
      submit.disabled = true;
      submit.textContent = 'Отправлено';
    });
  }

  /* ============== BOOT ============== */
  document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    renderMasters();
    renderGallery();
    renderReviews();
    initFilters();
    initBA();
    initHeader();
    initBooking();
  });
})();
