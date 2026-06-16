import { tx, getLang } from './i18n.js';
import { filterExperiencias } from './data.js';
import { renderGrid } from './card.js';
import { openModal } from './modal.js';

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

export function initGrade(allExperiencias, initialHotelaria, initialCategoria, showSection) {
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
