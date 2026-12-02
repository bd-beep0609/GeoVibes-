import { Lugar } from '../services/lugares';

/**
 * Resuelve de forma dinámica un emoji adecuado para el lugar o categoría turística.
 * Si el campo `icono` viene vacío, nulo o contiene '???', analiza el nombre, categoría
 * y descripción para asignar un emoji representativo y de alta fidelidad visual.
 */
export const getLugarEmoji = (item: Partial<Lugar>): string => {
  const icono = item.categoriaIcono?.trim();
  // Si categoriaIcono está vacío o contiene texto corrupto de codificación (mojibake UTF-8 como 'ðŸ', 'ð', '?' o '???'), se ignora
  const esCorruptoOInvalido = !icono || /[\?ðŸ\uFFFD]/.test(icono);
  if (!esCorruptoOInvalido) {
    return icono;
  }

  const cat = (item.categoriaNombre || '').toLowerCase();
  const nom = (item.nombre || '').toLowerCase();
  const desc = (item.descripcion || '').toLowerCase();
  const texto = `${cat} ${nom} ${desc}`;

  // Playa / Costa / Mar / Islas
  if (/playa|costa|cayo|bah[ií]a|mar|isla|beach|archipi[eé]lago|arrecife/i.test(texto)) {
    return '🏖️';
  }

  // Volcanes y actividad geotérmica
  if (/volc[aá]n|cr[aá]ter|ilamatepec|arenal|bar[uú]|boquer[oó]n|masaya|pico/i.test(texto)) {
    return '🌋';
  }

  // Cascadas / Ríos / Lagos / Océanos
  if (/cascada|catarata|salto|r[ií]o|lago|laguna|poza|cenote|bassin|waterfall|dunn/i.test(texto)) {
    return '🌊';
  }

  // Naturaleza / Parques / Selva / Montañas / Cavernas / Ecoturismo
  if (/parque|bosque|reserva|selva|ca[nñ][oó]n|monta[nñ]a|yunque|monteverde|tortuguero|cueva|caverna|ecoturismo|naturaleza|fauna|flora/i.test(texto)) {
    return '🌿';
  }

  // Historia / Arqueología / Monumentos / Iglesias / Castillos / Ruinas
  if (/historia|arqueolog|ruina|pir[aá]mide|maya|inca|chich[eé]n|teotihuac[aá]n|tikal|cop[aá]n|cer[eé]n|castillo|fuerte|fortaleza|templo|monumento|catedral|iglesia|palacio|ciudadela|morro/i.test(texto)) {
    return '🏛️';
  }

  // Ciudad / Centros urbanos / Arquitectura moderna / Puentes
  if (/ciudad|centro hist[oó]rico|torre|puente|avenida|malec[oó]n|urbano|barrio|viejo|colonial|golden gate/i.test(texto)) {
    return '🏙️';
  }

  // Gastronomía / Comida típica
  if (/gastronom|comida|restaurante|mercado|caf[eé]|degustaci[oó]n|culinari|asado/i.test(texto)) {
    return '🍽️';
  }

  // Aventura / Deportes / Senderismo / Teleférico
  if (/aventura|senderismo|trekking|escalada|telef[eé]rico|canopy|rafting|surf|buceo|deporte/i.test(texto)) {
    return '🧭';
  }

  // Museos / Arte / Cultura musical
  if (/museo|arte|teatro|galer[ií]a|bob marley/i.test(texto)) {
    return '🎨';
  }

  // Fallbacks directos por coincidencia de categoría
  if (/playa/i.test(cat)) return '🏖️';
  if (/historia/i.test(cat)) return '🏛️';
  if (/naturaleza/i.test(cat)) return '🌿';
  if (/ciudad/i.test(cat)) return '🏙️';
  if (/aventura/i.test(cat)) return '🧭';

  return '📍';
};
