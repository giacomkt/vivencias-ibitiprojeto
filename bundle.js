// Ibiti Catálogo — bundle v1781637711
const t = {
  pt: {
    nav_curadoria: 'Deixe o Ibiti recomendar',
    nav_explorar: 'Explorar tudo',
    home_tagline: 'Um território vivo de 6.000 hectares esperando por você.',
    home_cta1: 'Deixe o Ibiti recomendar',
    home_cta2: 'Explorar tudo',
    filter_hotelaria: 'Hospedagem',
    filter_categoria: 'Como quer passar o tempo?',
    filter_todos: 'Todos',
    hotel_engenho: 'Engenho',
    hotel_village: 'Village',
    hotel_areiao: 'Areião',
    ritmo_contemplativo: 'Contemplativo',
    ritmo_ativo: 'Ativo',
    share: 'Compartilhar',
    share_wpp: 'WhatsApp',
    empreendedor_label: 'Empreendedor',
    duracao_label: 'Duração',
    hotel_label: 'Hospedagem',
    ritmo_label: 'Ritmo',
    preco_label: 'Preço',
    dificuldade_label: 'Dificuldade',
    distancia_label: 'Distância',
    ver_tudo: 'Ver todas as experiências',
    voltar: '← Voltar',
    curadoria_step1: 'Onde você vai se hospedar?',
    curadoria_step2: 'Como quer passar o tempo?',
    curadoria_pular: 'Ver tudo',
    curadoria_resultado: 'Experiências do Ibiti para você',
    curadoria_vazio: 'Não encontramos experiências para esse perfil. Experimente explorar tudo.',
    cat_inclusa: 'Atividade Inclusa',
    cat_relaxar: 'Relaxar',
    cat_caminhar: 'Caminhar e Descobrir',
    cat_pedalar: 'Pedalar',
    cat_cavalgar: 'Cavalgar',
    cat_aprender: 'Aprender e Sentir',
    cat_sabor: 'Ir além do sabor',
  },
  en: {
    nav_curadoria: 'Let Ibiti recommend',
    nav_explorar: 'Explore everything',
    home_tagline: 'A living territory of 6,000 hectares waiting for you.',
    home_cta1: 'Let Ibiti recommend',
    home_cta2: 'Explore everything',
    filter_hotelaria: 'Stay',
    filter_categoria: 'How do you want to spend your time?',
    filter_todos: 'All',
    hotel_engenho: 'Engenho',
    hotel_village: 'Village',
    hotel_areiao: 'Areião',
    ritmo_contemplativo: 'Contemplative',
    ritmo_ativo: 'Active',
    share: 'Share',
    share_wpp: 'WhatsApp',
    empreendedor_label: 'Host',
    duracao_label: 'Duration',
    hotel_label: 'Stay',
    ritmo_label: 'Pace',
    preco_label: 'Price',
    dificuldade_label: 'Difficulty',
    distancia_label: 'Distance',
    ver_tudo: 'See all experiences',
    voltar: '← Back',
    curadoria_step1: 'Where are you staying?',
    curadoria_step2: 'How do you want to spend your time?',
    curadoria_pular: 'See everything',
    curadoria_resultado: 'Ibiti experiences for you',
    curadoria_vazio: 'No experiences found. Try exploring everything.',
    cat_inclusa: 'Included',
    cat_relaxar: 'Unwind',
    cat_caminhar: 'Hike & Explore',
    cat_pedalar: 'Cycling',
    cat_cavalgar: 'Horse Riding',
    cat_aprender: 'Learn & Feel',
    cat_sabor: 'Dining',
  }
};

let _lang = localStorage.getItem('ibiti_lang') || 'pt';

function getLang() { return _lang; }

function setLang(lang) {
  _lang = lang;
  localStorage.setItem('ibiti_lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[lang][key]) el.textContent = t[lang][key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

function tx(key) {
  return t[_lang][key] || t['pt'][key] || key;
}

let _cache = null;

async function getExperiencias() {
  if (_cache) return _cache;
  const res = await fetch('/data/experiencias.json?v=' + Date.now());
  const json = await res.json();
  _cache = json.experiencias;
  return _cache;
}

function filterExperiencias(list, filters) {
  return list.filter(exp => {
    if (filters.hotelaria && !exp.hotelaria.includes(filters.hotelaria)) return false;
    if (filters.categoria && exp.categoriaFiltro !== filters.categoria) return false;
    return true;
  });
}

function matchesCuradoria(exp, answers) {
  if (answers.hotelaria && !exp.hotelaria.includes(answers.hotelaria)) return false;
  if (answers.categoria && exp.categoriaFiltro !== answers.categoria) return false;
  return true;
}


const INTENCAO_ICON = {
  'Bem-estar': '✦', 'Wellness': '✦',
  'Aventura': '◈', 'Adventure': '◈',
  'Conexão': '◎', 'Connection': '◎',
  'Sabores': '◇', 'Flavors': '◇',
  'Natureza': '◉', 'Nature': '◉',
};

function buildCardCarousel(exp, nome) {
  const imgs = exp.imagens || [];
  const icon = INTENCAO_ICON[exp.intencao?.[0]] || '◦';
  const meta = [exp.duracao, exp.ritmo].filter(Boolean).join(' · ');

  if (!imgs.length) {
    return `
      <div class="card-img card-overlay-wrap">
        <div class="card-img-placeholder">${icon}</div>
        <div class="card-overlay">
          ${meta ? `<span class="card-overlay-meta">${meta}</span>` : ''}
          <h3 class="card-overlay-title">${nome}</h3>
        </div>
      </div>`;
  }

  const slides = imgs.map((src, i) =>
    `<div class="card-slide"><img src="/images/${src}" alt="${nome}" loading="lazy"></div>`
  ).join('');

  const dots = imgs.length > 1
    ? `<div class="card-carousel-dots">${imgs.map((_, i) =>
        `<span class="card-carousel-dot${i === 0 ? ' active' : ''}"></span>`
      ).join('')}</div>`
    : '';

  return `
    <div class="card-img card-carousel-wrap card-overlay-wrap">
      ${slides}${dots}
      <div class="card-overlay">
        ${meta ? `<span class="card-overlay-meta">${meta}</span>` : ''}
        <h3 class="card-overlay-title">${nome}</h3>
      </div>
    </div>`;
}

function renderCard(exp, onClick) {
  const lang = getLang();
  const nome = exp.nome[lang] || exp.nome.pt;

  const card = document.createElement('article');
  card.className = 'card card-minimal';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.innerHTML = buildCardCarousel(exp, nome);

  // Carousel swipe via scroll-snap
  const wrap = card.querySelector('.card-carousel-wrap');
  if (wrap) {
    const dotsEls = card.querySelectorAll('.card-carousel-dot');
    wrap.addEventListener('scroll', () => {
      const index = Math.round(wrap.scrollLeft / wrap.offsetWidth);
      dotsEls.forEach((d, i) => d.classList.toggle('active', i === index));
    }, { passive: true });

    let startX = 0;
    wrap.addEventListener('pointerdown', e => { startX = e.clientX; });
    wrap.addEventListener('click', e => {
      if (Math.abs(e.clientX - startX) > 5) e.stopPropagation();
    });
  }

  const trigger = () => onClick(exp);
  card.addEventListener('click', trigger);
  card.addEventListener('keydown', e => { if (e.key === 'Enter') trigger(); });
  return card;
}

function renderGrid(container, list, onClick) {
  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = `<div class="empty-state"><p>${tx('curadoria_vazio')}</p></div>`;
    return;
  }
  list.forEach(exp => container.appendChild(renderCard(exp, onClick)));
}


let currentSlide = 0;
let slides = [];

function buildCarousel(exp) {
  slides = exp.imagens || [];
  currentSlide = 0;

  if (!slides.length) {
    return `<div class="modal-carousel"><div class="carousel-placeholder">◉</div></div>`;
  }

  const imgs = slides.map((src, i) =>
    `<img src="/images/${src}" alt="" style="display:${i===0?'block':'none'};width:100%;height:100%;object-fit:cover;" data-slide="${i}">`
  ).join('');

  const dots = slides.length > 1
    ? `<div class="carousel-nav">${slides.map((_, i) =>
        `<span class="carousel-dot${i===0?' active':''}" data-dot="${i}"></span>`
      ).join('')}</div>`
    : '';

  const btns = slides.length > 1
    ? `<button class="carousel-btn prev" aria-label="Anterior">‹</button>
       <button class="carousel-btn next" aria-label="Próximo">›</button>`
    : '';

  return `<div class="modal-carousel">${imgs}${dots}${btns}</div>`;
}

function goSlide(n, overlay) {
  const imgs = overlay.querySelectorAll('[data-slide]');
  const dots = overlay.querySelectorAll('[data-dot]');
  imgs[currentSlide].style.display = 'none';
  dots[currentSlide]?.classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  imgs[currentSlide].style.display = 'block';
  dots[currentSlide]?.classList.add('active');
}

function openModal(exp) {
  const lang = getLang();
  const nome = exp.nome[lang] || exp.nome.pt;
  const desc = exp.descricao[lang] || exp.descricao.pt;
  const hoteis = exp.hotelaria.join(' · ');

  const overlay = document.getElementById('modal-overlay');

  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${nome}">
      <div class="modal-handle"></div>
      ${buildCarousel(exp)}
      <div class="modal-body">
        <p class="modal-hotel">${hoteis}</p>
        <h2 class="modal-title">${nome}</h2>
        ${desc ? `<p class="modal-desc">${desc}</p>` : ''}

        <div class="modal-meta">
          ${exp.duracao ? `<div class="modal-meta-item">
            <span class="modal-meta-label">${tx('duracao_label')}</span>
            <span class="modal-meta-value">${exp.duracao}</span>
          </div>` : ''}
          ${exp.valor ? `<div class="modal-meta-item">
            <span class="modal-meta-label">${tx('preco_label')}</span>
            <span class="modal-meta-value">${exp.valor}</span>
          </div>` : ''}
          ${exp.dificuldade ? `<div class="modal-meta-item">
            <span class="modal-meta-label">${tx('dificuldade_label')}</span>
            <span class="modal-meta-value">${exp.dificuldade}</span>
          </div>` : ''}
          ${exp.distancia ? `<div class="modal-meta-item">
            <span class="modal-meta-label">${tx('distancia_label')}</span>
            <span class="modal-meta-value">${exp.distancia}</span>
          </div>` : ''}
        </div>

        ${exp.video ? `<div class="modal-video">
          <iframe src="${exp.video}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
        </div>` : ''}

        ${exp.empreendedor ? `<div class="modal-empreendedor">
          <div class="modal-empreendedor-icon">◉</div>
          <div>
            <div class="modal-meta-label">${tx('empreendedor_label')}</div>
            <div style="font-weight:500">${exp.empreendedor}</div>
          </div>
        </div>` : ''}

        <div class="modal-share">
          <button class="btn btn-ghost" id="share-link">${tx('share')} ↗</button>
          <button class="btn btn-primary" id="share-wpp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.552 4.104 1.52 5.83L0 24l6.337-1.502A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.874 0-3.638-.487-5.172-1.341l-.371-.214-3.762.892.908-3.663-.237-.389A9.961 9.961 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            ${tx('share_wpp')}
          </button>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Carousel
  overlay.querySelector('.carousel-btn.prev')?.addEventListener('click', () => goSlide(currentSlide - 1, overlay));
  overlay.querySelector('.carousel-btn.next')?.addEventListener('click', () => goSlide(currentSlide + 1, overlay));
  overlay.querySelectorAll('[data-dot]').forEach(dot => {
    dot.addEventListener('click', () => goSlide(+dot.dataset.dot, overlay));
  });

  // Share
  const url = `${location.origin}${location.pathname}?exp=${exp.id}`;
  overlay.querySelector('#share-link').addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({ title: nome, url });
    } else {
      navigator.clipboard.writeText(url).then(() => alert('Link copiado!'));
    }
  });
  overlay.querySelector('#share-wpp').addEventListener('click', () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(nome + ' — ' + url)}`, '_blank');
  });

  // Close on backdrop
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}


const CURADORIA_CATEGORIAS = [
  { pt: 'Relaxar',              en: 'Unwind',         img: '/images/cat-relaxar.jpg'   },
  { pt: 'Caminhar e Descobrir', en: 'Hike & Explore', img: '/images/cat-caminhar.jpg'  },
  { pt: 'Pedalar',              en: 'Cycling',        img: '/images/cat-pedalar.jpg'   },
  { pt: 'Cavalgar',             en: 'Horse Riding',   img: '/images/cat-cavalgar.jpg'  },
  { pt: 'Aprender e Sentir',    en: 'Learn & Feel',   img: '/images/cat-aprender.jpg'  },
  { pt: 'Ir além do sabor',     en: 'Dining',         img: '/images/cat-sabor.jpg'     },
];

const CAT_ICONS = {
  'Relaxar': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>`,
  'Caminhar e Descobrir': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
  'Pedalar': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
  'Cavalgar': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456"/><path d="m15 5 1.425-1.425"/><path d="m17 8 1.53-1.53"/><path d="M9.713 12.185 7 18"/></svg>`,
  'Aprender e Sentir': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  'Ir além do sabor': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
};

function catLabel(cat) {
  return getLang() === 'en' ? cat.en : cat.pt;
}

function initCategoria(allExperiencias, hotelaria, showSection) {
  const section = document.getElementById('section-categoria');

  const cardsHTML = CURADORIA_CATEGORIAS.map((c, index) => `
    <div class="categoria-card" data-cat="${c.pt}" role="button" tabindex="0" style="animation-delay: ${index * 0.05}s">
      <div class="categoria-card-icon">${CAT_ICONS[c.pt] || ''}</div>
      <div class="categoria-card-content">
        <p class="categoria-card-name">${catLabel(c)}</p>
      </div>
      <span class="categoria-card-arrow">→</span>
    </div>
  `).join('');

  const dotsHTML = CURADORIA_CATEGORIAS.map((_, i) =>
    `<span class="cat-dot${i === 0 ? ' active' : ''}" data-i="${i}"></span>`
  ).join('');

  section.innerHTML = `
    <div class="categoria-header">
      <button class="categoria-back-btn" id="cat-back">← ${getLang() === 'en' ? 'Back' : 'Voltar'}</button>
    </div>
    <p class="categoria-title">${tx('curadoria_step2')}</p>
    <div class="categoria-cards" id="cat-scroll">${cardsHTML}</div>
    <div class="categoria-footer">
      <div class="cat-dots">${dotsHTML}</div>
      <button class="categoria-ver-tudo" id="cat-ver-tudo">
        ${getLang() === 'en' ? 'See all experiences' : 'Ver todas as experiências'}
      </button>
    </div>
  `;

  // Load images lazily (fallback to CSS gradient if missing)
  section.querySelectorAll('.categoria-card-bg[data-img]').forEach(el => {
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url('${el.dataset.img}')`; };
    img.src = el.dataset.img;
  });

  // Card clicks
  section.querySelectorAll('.categoria-card').forEach(card => {
    const trigger = () => {
      showSection('section-grade');
      initGrade(allExperiencias, hotelaria, card.dataset.cat, showSection);
    };
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', e => { if (e.key === 'Enter') trigger(); });
  });

  // Dots / Scroll logic
  const scrollContainer = section.querySelector('#cat-scroll');
  const dots = section.querySelectorAll('.cat-dot');
  
  if (scrollContainer && dots.length > 0) {
    // Update active dot on scroll
    scrollContainer.addEventListener('scroll', () => {
      const scrollLeft = scrollContainer.scrollLeft;
      const cardWidth = scrollContainer.children[0].offsetWidth;
      // We calculate index based on scroll position
      const index = Math.round(scrollLeft / cardWidth);
      if (index >= 0 && index < dots.length) {
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
      }
    });

    // Scroll to card when dot is clicked
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        const cardWidth = scrollContainer.children[0].offsetWidth;
        // In CSS we have 0.75rem gap (12px), but scroll-snap handles the exact centering
        // Using scroll-snap means we can just set scrollLeft to index * cardWidth roughly
        scrollContainer.scrollTo({
          left: i * (cardWidth + 12),
          behavior: 'smooth'
        });
      });
    });
  }

  // Back
  section.querySelector('#cat-back').addEventListener('click', () => {
    showSection('section-hotel');
  });

  // Ver tudo
  section.querySelector('#cat-ver-tudo').addEventListener('click', () => {
    showSection('section-grade');
    initGrade(allExperiencias, hotelaria, null, showSection);
  });
}


const HOTEIS = ['Engenho', 'Village', 'Areião'];

const GRADE_CATEGORIAS = [
  { pt: 'Relaxar',         en: 'Unwind',         },
  { pt: 'Caminhar e Descobrir', en: 'Hike & Explore',  },
  { pt: 'Pedalar',              en: 'Cycling',         },
  { pt: 'Cavalgar',             en: 'Horse Riding',    },
  { pt: 'Aprender e Sentir',    en: 'Learn & Feel',    },
  { pt: 'Ir além do sabor',     en: 'Dining',          },
];

function catLabel(cat) {
  return getLang() === 'en' ? cat.en : cat.pt;
}

const ICONS = {
  'Relaxar': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>`,
  'Caminhar e Descobrir': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
  'Pedalar': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
  'Cavalgar': `<svg width="14" height="14" viewBox="0 0 100 100" fill="currentColor" stroke="none" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="M72 8c-3 0-6 1-8 3l-4-3c-2-1-4-1-6 0l-8 5c-4 2-7 6-8 11l-2 8c-1 3 0 6 2 8l2 2-1 5-6 18c-1 3 1 6 4 6h4c2 0 4-2 5-4l4-12h8l4 12c1 2 3 4 5 4h4c3 0 5-3 4-6l-5-16 1-3c3-1 6-3 8-7l3-7c1-2 1-5 0-7l-1-4 2-3c2-3 1-7-2-9l-3-2c-2-1-4-1-5 0z"/></svg>`,
  'Aprender e Sentir': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
  'Ir além do sabor': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`
};

function initGrade(allExperiencias, initialHotelaria, initialCategoria, showSection) {
  const section = document.getElementById('section-grade');
  const filters = {
    hotelaria: initialHotelaria || null,
    categoria: initialCategoria || null,
  };

  let panelOpen = false;

  function countActiveFilters() {
    return (filters.hotelaria ? 1 : 0) + (filters.categoria ? 1 : 0);
  }

  function buildFilterBar(container) {
    const count = countActiveFilters();
    const activeTags = [
      filters.hotelaria ? { label: filters.hotelaria, key: 'hotelaria' } : null,
      filters.categoria ? { label: filters.categoria, key: 'categoria' } : null,
    ].filter(Boolean);

    container.innerHTML = `
      <div class="filter-toggle-bar">
        <button class="filter-toggle-btn${count > 0 ? ' has-filters' : ''}" id="filter-toggle-btn">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>
          ${getLang() === 'en' ? 'Filter' : 'Filtrar'}
          ${count > 0 ? `<span class="filter-count">${count}</span>` : ''}
        </button>
        <div class="filter-active-tags">
          ${activeTags.map(t => `<button class="filter-active-tag" data-key="${t.key}">${t.label} ×</button>`).join('')}
        </div>
      </div>
      <div class="filter-panel${panelOpen ? ' open' : ''}" id="filter-panel">
        <div style="margin-bottom:var(--space-md)">
          <p style="font-size:0.56rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--bege);margin-bottom:0.6rem">${tx('filter_hotelaria')}</p>
          <div class="filter-group" id="filter-hotelaria">
            ${HOTEIS.map(h =>
              `<button class="filter-chip primary${filters.hotelaria === h ? ' active' : ''}" data-val="${h}">${h}</button>`
            ).join('')}
          </div>
        </div>
        <div>
          <p style="font-size:0.56rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--bege);margin-bottom:0.6rem">${tx('filter_categoria')}</p>
          <div class="filter-group" id="filter-categoria">
            ${GRADE_CATEGORIAS.map(c =>
              `<button class="filter-chip${filters.categoria === c.pt ? ' active' : ''}" data-val="${c.pt}">${ICONS[c.pt] || ''}${catLabel(c)}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#filter-toggle-btn').addEventListener('click', () => {
      panelOpen = !panelOpen;
      container.querySelector('#filter-panel').classList.toggle('open', panelOpen);
    });

    container.querySelectorAll('.filter-active-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        filters[tag.dataset.key] = null;
        buildFilterBar(container);
        renderGrid(section.querySelector('#grade-grid'), filterExperiencias(allExperiencias, filters), openModal);
      });
    });

    container.querySelector('#filter-hotelaria').querySelectorAll('.filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.hotelaria = filters.hotelaria === btn.dataset.val ? null : btn.dataset.val;
        buildFilterBar(container);
        renderGrid(section.querySelector('#grade-grid'), filterExperiencias(allExperiencias, filters), openModal);
      });
    });

    container.querySelector('#filter-categoria').querySelectorAll('.filter-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.categoria = filters.categoria === btn.dataset.val ? null : btn.dataset.val;
        buildFilterBar(container);
        renderGrid(section.querySelector('#grade-grid'), filterExperiencias(allExperiencias, filters), openModal);
      });
    });
  }

  section.innerHTML = `
    <div style="padding:var(--space-md) var(--space-sm);">
      <button id="grade-back" class="btn btn-ghost" style="margin-bottom:var(--space-md);font-size:0.64rem;padding:0.72rem 1.6rem;min-height:42px">${tx('voltar')}</button>
      <h2 style="font-family:var(--font-titulo);font-size:clamp(1.6rem,5vw,2.4rem);color:var(--verde-musgo);margin-bottom:var(--space-md)">
        ${getLang() === 'en' ? 'Experiences' : 'Experiências'}
      </h2>
      <div id="grade-filters" style="margin-bottom:var(--space-md)"></div>
      <div class="grid-results" id="grade-grid"></div>
    </div>
  `;

  buildFilterBar(section.querySelector('#grade-filters'));
  renderGrid(section.querySelector('#grade-grid'), filterExperiencias(allExperiencias, filters), openModal);

  section.querySelector('#grade-back').addEventListener('click', () => {
    showSection('section-hotel');
  });
}


function showSection(id) {
  ['section-hotel', 'section-categoria', 'section-grade'].forEach(s => {
    document.getElementById(s).style.display = s === id ? 'flex' : 'none';
  });
  // hotel section uses flex-direction:column via CSS
  if (id === 'section-hotel') {
    document.getElementById('section-hotel').style.display = 'flex';
  }
  if (id === 'section-categoria') {
    document.getElementById('section-categoria').style.display = 'flex';
  }
  if (id === 'section-grade') {
    document.getElementById('section-grade').style.display = 'block';
  }
  window.scrollTo(0, 0);
}

function loadHotelImages() {
  document.querySelectorAll('.hotel-panel-bg[data-img]').forEach(el => {
    const src = el.dataset.img;
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url('${src}')`; };
    img.src = src;
  });
}

function init() {
  loadHotelImages();

  // Lang switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  setLang(getLang());

  // Hotel panel clicks
  document.querySelectorAll('.hotel-panel').forEach(panel => {
    const trigger = async () => {
      const hotel = panel.dataset.hotel;
      showSection('section-categoria');
      const experiencias = await getExperiencias();
      initCategoria(experiencias, hotel, showSection);
    };
    panel.addEventListener('click', trigger);
    panel.addEventListener('keydown', e => { if (e.key === 'Enter') trigger(); });
  });

  // Deep link: ?exp=<id>
  const params = new URLSearchParams(location.search);
  const expId = params.get('exp');
  if (expId) {
    getExperiencias().then(experiencias => {
      const exp = experiencias.find(e => e.id === +expId);
      if (exp) {
        showSection('section-grade');
        initGrade(experiencias, null, null, showSection);
        openModal(exp);
      }
    });
  }

  // Re-render on lang change
  document.addEventListener('langchange', () => {
    // Hotel names stay static — no re-render needed
  });
}

init();

