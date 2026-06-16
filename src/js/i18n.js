export const t = {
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

export function getLang() { return _lang; }

export function setLang(lang) {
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

export function tx(key) {
  return t[_lang][key] || t['pt'][key] || key;
}
