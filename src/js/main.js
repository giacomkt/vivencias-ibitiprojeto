import { setLang, getLang, tx } from './i18n.js';
import { getExperiencias } from './data.js';
import { initGrade } from './grade.js';
import { initCategoria } from './curadoria.js';
import { openModal, closeModal } from './modal.js';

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
