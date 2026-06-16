import { getLang, tx } from './i18n.js';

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

export function renderCard(exp, onClick) {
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

export function renderGrid(container, list, onClick) {
  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = `<div class="empty-state"><p>${tx('curadoria_vazio')}</p></div>`;
    return;
  }
  list.forEach(exp => container.appendChild(renderCard(exp, onClick)));
}
