import { tx, getLang } from './i18n.js';
import { renderGrid } from './card.js';
import { openModal } from './modal.js';
import { initGrade } from './grade.js';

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

export function initCategoria(allExperiencias, hotelaria, showSection) {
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
