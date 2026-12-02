/**
 * Formación de figuras: cuánto se condensa el patrón animado en figuras
 * cerradas y nítidas (manchas, ocelos, anillos) en lugar de un trazo
 * continuo que se disuelve en el fondo.
 *
 *   0 → el patrón es un laberinto continuo, sin figuras (camuflaje puro).
 *   1 → el patrón se agrupa en figuras aisladas y contrastadas (aposematismo).
 *
 * El valor se calcula a partir de los detalles del catálogo (info.md):
 * cada detalle aporta una puntuación entre 0 y 1 y se combinan con pesos.
 */

/** Peso de cada detalle en el resultado final (suman 1). */
export const FORMATION_WEIGHTS = {
  adaptation: 0.45,
  action: 0.35,
  sense: 0.1,
  use: 0.1,
};

/**
 * Tipo de adaptación: el camuflaje se funde con el entorno, el mimetismo
 * copia una forma ajena (figuras reconocibles pero ambiguas) y el
 * aposematismo se anuncia con figuras nítidas.
 */
const ADAPTATION_SCORES = {
  camuflaje: 0.1,
  mimetismo: 0.55,
  aposematismo: 1,
};

/** Acción: de ocultarse (sin figura) a advertir (figura máxima). */
const ACTION_SCORES = {
  ocultarse: 0.05,
  cubrirse: 0.1,
  emboscar: 0.15,
  alimentarse: 0.3,
  despistar: 0.45,
  confundir: 0.5,
  imitar: 0.6,
  pretender: 0.6,
  aturdir: 0.7,
  asustar: 0.85,
  intimidar: 0.85,
  ahuyentar: 0.85,
  advertir: 1,
};

/** Sentido al que va dirigida la estrategia: las figuras son señales visuales. */
const SENSE_SCORES = {
  vision: 1,
  sonido: 0.4,
  audicion: 0.4,
  olfato: 0.2,
};

/** Uso: quien caza no se deja ver; quien se reproduce o sobrevive se muestra más. */
const USE_SCORES = {
  caza: 0.15,
  supervivencia: 0.6,
  reproduccion: 0.8,
};

const NEUTRAL = 0.5;

function normalize(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Media de las puntuaciones de los términos presentes en el texto ("Ocultarse y advertir"). */
function scoreTerms(value, scores) {
  const terms = normalize(value)
    .split(/\s+y\s+|,|\//)
    .map((term) => term.trim())
    .filter(Boolean);
  const matched = terms
    .map((term) => scores[term])
    .filter((score) => typeof score === "number");
  if (!matched.length) return NEUTRAL;
  return matched.reduce((sum, score) => sum + score, 0) / matched.length;
}

/**
 * Puntuación de cada detalle y valor final de formación de un animal.
 * @param {{ adaptation: string, action: string, sense: string, use: string }} animal
 */
export function formationBreakdown(animal) {
  const scores = {
    adaptation: scoreTerms(animal.adaptation, ADAPTATION_SCORES),
    action: scoreTerms(animal.action, ACTION_SCORES),
    sense: scoreTerms(animal.sense, SENSE_SCORES),
    use: scoreTerms(animal.use, USE_SCORES),
  };
  const value = Object.entries(FORMATION_WEIGHTS).reduce(
    (sum, [key, weight]) => sum + scores[key] * weight,
    0,
  );
  return { scores, value: Math.round(Math.min(Math.max(value, 0), 1) * 1000) / 1000 };
}

export function animalFormation(animal) {
  return formationBreakdown(animal).value;
}

/** Formación media de un grupo (vista de elemento o portada). */
export function averageFormation(list) {
  if (!list.length) return NEUTRAL;
  const total = list.reduce((sum, animal) => sum + animal.formation, 0);
  return Math.round((total / list.length) * 1000) / 1000;
}
