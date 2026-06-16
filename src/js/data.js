let _cache = null;

export async function getExperiencias() {
  if (_cache) return _cache;
  const res = await fetch('/data/experiencias.json?v=' + Date.now());
  const json = await res.json();
  _cache = json.experiencias;
  return _cache;
}

export function filterExperiencias(list, filters) {
  return list.filter(exp => {
    if (filters.hotelaria && !exp.hotelaria.includes(filters.hotelaria)) return false;
    if (filters.categoria && exp.categoriaFiltro !== filters.categoria) return false;
    return true;
  });
}

export function matchesCuradoria(exp, answers) {
  if (answers.hotelaria && !exp.hotelaria.includes(answers.hotelaria)) return false;
  if (answers.categoria && exp.categoriaFiltro !== answers.categoria) return false;
  return true;
}
