import { getLang, tx } from './i18n.js';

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

export function openModal(exp) {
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

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}
