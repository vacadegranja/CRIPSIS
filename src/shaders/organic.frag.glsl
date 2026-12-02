uniform float uTime;
uniform float uReveal;
uniform float uOpacity;
uniform float uScroll;
uniform float uPointerActive;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uCoverColorA;
uniform vec3 uCoverColorB;
uniform vec3 uCoverColorC;

// Variante actual (A) y destino (B), mezcladas con uVariantMix.
uniform float uVariantA;
uniform float uVariantB;
uniform float uVariantMix;

// Parámetros visuales del patrón.
uniform float uIntensity;
uniform float uFlowScale;
uniform float uFlowStrength;
uniform float uFieldScale;
uniform float uBandFrequency;
uniform float uLineWidth;
uniform float uLineSoftness;
uniform float uHaloStrength;
uniform float uPointerRadius;
uniform float uPointerStrength;

// Formación de figuras (0–1), derivada de los detalles de cada animal:
// 0 = trazo continuo que se disuelve (camuflaje), 1 = figuras cerradas y nítidas (aposematismo).
uniform float uFormation;
uniform float uFigureScale;

// Transición entre páginas: 0 = sin cubrir, 1 = pantalla cubierta.
uniform float uCover;
uniform float uCoverEdge;
uniform float uCoverScale;
uniform float uCoverDirection;
uniform float uCoverGlow;
uniform float uCoverLines;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += noise(p) * amplitude;
    p = p * 2.03 + 17.1;
    amplitude *= 0.5;
  }
  return value;
}

// Celdas de Voronoi con centros que derivan lentamente. Devuelve (F1, F2):
// distancia al centro más cercano y al segundo más cercano.
vec2 figureCells(vec2 p, float t) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 seed = vec2(hash(cell + offset), hash(cell + offset + 19.19));
      vec2 center = offset + 0.5 + 0.32 * sin(t * 0.8 + 6.2831 * seed);
      float d = length(center - local);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return vec2(f1, f2);
}

// Devuelve (lines, halo) para una variante: 0 agua, 1 aire, 2 tierra, 3 diagonal.
vec2 variantPattern(float variant, vec2 p, vec2 fieldUv, vec2 flow, float t, float baseLines, float baseHalo) {
  float lines = baseLines;
  float halo = baseHalo;

  if (variant < 0.5) {
    float waves = sin(fieldUv.x * 2.0 + sin(fieldUv.y * 2.4 + t));
    float variantBands = 1.0 - smoothstep(0.04, 0.15, abs(waves - 0.08));
    halo += variantBands * 0.20;
  } else if (variant < 1.5) {
    vec2 featherCell = fract(fieldUv * vec2(0.62, 1.0)) - 0.5;
    float featherEye = length(featherCell * vec2(0.72, 1.5));
    float featherRings = abs(fract(featherEye * 3.2) - 0.5);
    float eyeLines = 1.0 - smoothstep(0.07, 0.19, featherRings);
    float featherVein = 1.0 - smoothstep(0.025, 0.075, abs(featherCell.x + featherCell.y * 0.22));
    lines = max(eyeLines * 0.82, featherVein * 0.48);
    halo = eyeLines * 0.24;
  } else if (variant < 2.5) {
    float terrain = fbm(p * 2.8 + flow * 0.55);
    float contour = abs(fract(terrain * 13.0) - 0.5);
    float indexContour = abs(fract(terrain * 3.25) - 0.5);
    float contourLines = 1.0 - smoothstep(0.025, 0.075, contour);
    float majorLines = 1.0 - smoothstep(0.035, 0.095, indexContour);
    lines = max(contourLines * 0.72, majorLines);
    halo = contourLines * 0.12 + majorLines * 0.24;
  } else {
    float diagonal = 1.0 - smoothstep(0.02, 0.11, abs(sin((fieldUv.x + fieldUv.y) * 2.2)));
    lines = max(lines, diagonal * 0.68);
  }

  return vec2(lines, halo);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 screen = (vUv - 0.5) * vec2(aspect, 1.0);
  float distanceFromTop = 1.0 - vUv.y;
  float coverNoise = noise(screen * uCoverScale) * 0.7
    + noise(screen * uCoverScale * 2.03 + 17.1) * 0.3;
  float coverField = mix(coverNoise, distanceFromTop, uCoverDirection);
  float threshold = mix(-uCoverEdge, 1.0 + uCoverEdge, uCover);
  float coverMask = 1.0 - smoothstep(threshold - uCoverEdge, threshold + uCoverEdge, coverField);
  float rim = (1.0 - smoothstep(0.0, uCoverEdge * 1.5, abs(coverField - threshold)))
    * step(0.0001, uCover) * step(uCover, 0.9999);
  vec3 coverColor = mix(uCoverColorA, uCoverColorB, smoothstep(0.2, 0.85, coverField));
  coverColor = mix(coverColor, uCoverColorC, smoothstep(0.62, 0.94, coverField));
  float coverBands = 1.0 - smoothstep(
    uCoverEdge,
    uCoverEdge + 0.1,
    abs(fract(coverField * 12.0) - 0.5)
  );
  coverColor = mix(coverColor, uCoverColorC, coverBands * uCoverLines * 0.28);
  if (coverMask >= 0.999) {
    gl_FragColor = vec4(mix(coverColor, uCoverColorC, rim * uCoverGlow), 1.0);
    return;
  }

  // El patrón se desplaza con el scroll para acompañar al contenido.
  vec2 p = screen - vec2(0.0, uScroll);
  float t = uTime * 0.075;

  // Campo de deformación lento para evitar un movimiento mecánico.
  vec2 flow = vec2(
    fbm(p * uFlowScale + vec2(t, -t * 0.7)),
    fbm(p * uFlowScale + vec2(-t * 0.6, t))
  );
  p += (flow - 0.5) * uFlowStrength;

  // El cursor empuja el campo y curva las líneas en su proximidad.
  vec2 pointer = (uPointer - 0.5) * vec2(aspect, 1.0) - vec2(0.0, uScroll);
  vec2 delta = p - pointer;
  float d = length(delta);
  float influence = exp(-d * d * uPointerRadius) * uPointerActive;
  vec2 safeDirection = delta / max(d, 0.0001);
  p += safeDirection * influence * uPointerStrength;
  p += vec2(-safeDirection.y, safeDirection.x) * influence * uPointerStrength;

  // Contornos orgánicos tipo laberinto / reacción-difusión.
  vec2 fieldUv = p * uFieldScale;
  float field = fbm(fieldUv + flow * 1.5);
  field += 0.11 * sin(fieldUv.x * 2.1 + sin(fieldUv.y * 1.7 + t));
  field += 0.07 * sin(fieldUv.y * 2.4 - fieldUv.x * 1.3);

  // Formación de figuras: el campo se curva alrededor de centros de Voronoi,
  // de modo que las bandas se cierran en anillos concéntricos.
  float formation = clamp(uFormation, 0.0, 1.0);
  float formationCurve = smoothstep(0.0, 1.0, formation);
  vec2 figureUv = fieldUv * 0.8 * uFigureScale + (flow - 0.5) * mix(1.4, 0.3, formation);
  vec2 cells = figureCells(figureUv, t);
  float figureDistance = cells.x;
  field = mix(field, figureDistance * 1.15 + field * 0.2, formationCurve * 0.8);

  float bands = abs(fract(field * uBandFrequency) - 0.5);
  float baseLines = 1.0 - smoothstep(uLineWidth, uLineWidth + uLineSoftness, bands);
  float baseHalo = exp(-bands * 17.0);

  vec2 patternA = variantPattern(uVariantA, p, fieldUv, flow, t, baseLines, baseHalo);
  vec2 pattern = patternA;
  if (uVariantMix > 0.001) {
    vec2 patternB = variantPattern(uVariantB, p, fieldUv, flow, t, baseLines, baseHalo);
    pattern = mix(patternA, patternB, uVariantMix);
  }
  float lines = pattern.x;
  float halo = pattern.y;

  // El trazo queda recortado dentro de cada figura; al subir la formación el
  // radio se reduce, el borde se afila y aparecen contorno y núcleo.
  float figureRadius = mix(1.15, 0.36, formationCurve);
  float figureSoftness = mix(0.3, 0.025, formation);
  float figureMask = 1.0 - smoothstep(figureRadius - figureSoftness, figureRadius + figureSoftness, figureDistance);
  float outlineWidth = uLineWidth * 0.5;
  float figureOutline = (1.0 - smoothstep(outlineWidth, outlineWidth + uLineSoftness * 0.35, abs(figureDistance - figureRadius)))
    * smoothstep(0.45, 0.85, formation);
  float figureCore = (1.0 - smoothstep(figureRadius * 0.3, figureRadius * 0.3 + 0.02, figureDistance))
    * smoothstep(0.6, 1.0, formation);
  // El espacio entre figuras (borde de Voronoi) se vacía para separarlas.
  float figureGap = smoothstep(0.0, 0.12, cells.y - cells.x);
  figureMask *= mix(1.0, figureGap, formation);

  lines = max(lines * figureMask, max(figureOutline, figureCore * 0.9));
  halo = halo * figureMask + figureOutline * 0.15;

  float paletteMix = smoothstep(0.16, 0.82, field);
  vec3 palette = mix(uColorA, uColorB, paletteMix);
  palette = mix(palette, uColorC, smoothstep(0.62, 0.94, field));

  // Entrada inicial: el patrón aparece de arriba hacia abajo.
  float revealMask = 1.0 - smoothstep(uReveal - 0.035, uReveal + 0.035, distanceFromTop);

  float ink = lines * (1.0 - uHaloStrength) + halo * uHaloStrength;
  float patternAlpha = revealMask * ink * uIntensity * uOpacity;
  vec3 color = palette * (lines * 0.92 + halo * 0.24);
  color += palette * influence * 0.18;

  // La cubierta conserva su paleta y forma aunque cambie la página de fondo.
  vec3 finalColor = mix(color, coverColor, coverMask);
  finalColor = mix(finalColor, uCoverColorC, rim * uCoverGlow);
  float alpha = max(patternAlpha, coverMask);
  alpha = max(alpha, rim * uCoverGlow);

  gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 1.0));
}
