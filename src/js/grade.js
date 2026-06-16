import { tx, getLang } from './i18n.js';
import { filterExperiencias } from './data.js';
import { renderGrid } from './card.js';
import { openModal } from './modal.js';

const HOTEIS = ['Engenho', 'Village', 'Areião'];

const GRADE_CATEGORIAS = [
  { pt: 'Wellness',                   en: 'Wellness',               },
  { pt: 'Aventuras ao Ar Livre',      en: 'Outdoor Adventures',     },
  { pt: 'Imersões Educativas',        en: 'Educational Immersions', },
  { pt: 'Experiências Gastronômicas', en: 'Culinary Experiences',   },
];

function catLabel(cat) {
  return getLang() === 'en' ? cat.en : cat.pt;
}

const ICONS = {
  'Wellness': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>`,
  'Aventuras ao Ar Livre': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`,
  'Imersões Educativas': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>`,
  'Experiências Gastronômicas': `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:6px;vertical-align:middle;margin-top:-2px"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`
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
