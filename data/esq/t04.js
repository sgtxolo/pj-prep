/* TEMA 4 · Fotografía */
E_(4, {
  intro: 'Fotografía policial: objetivos, exposición, modos de cámara, enfoque, profundidad de campo, hiperfocal, flash y trípode.',
  must: [
    '<b>Exposición</b> = equilibrio entre <b>apertura de diafragma, tiempo de exposición y sensibilidad (ISO)</b>; con luz artificial entra un 4º parámetro: la luz incorporada.',
    '<b>Subexpuesta</b> = oscura (menos luz que la real) · <b>sobreexpuesta</b> = clara.',
    'Fotómetro de <b>luz reflejada</b> (el interno) vs <b>luz incidente</b> (junto al sujeto, apuntando al lado opuesto).',
    'Modos: <b>Av/A</b> (eliges apertura → controla profundidad de campo) · <b>Tv/S</b> (eliges tiempo → controla movimiento) · <b>M</b> (todo manual: nocturna y flash).',
    '<b>Compensación de exposición</b>: devolverla siempre a <b>cero</b> como rutina.',
    '<b>Primero se ajusta la focal y luego se enfoca</b>; enfocar es el último ajuste.',
    'AF: <b>simple</b> (una vez, estático) · <b>AI Foco</b> (movimiento impredecible) · <b>AI Servo</b> (continuo, deportes).',
    '<b>Profundidad de campo</b>: el doble por detrás que por delante del punto enfocado. <b>Mayor apertura, mayor zoom y menor distancia → MENOR profundidad de campo</b>.',
    '<b>Hiperfocal</b>: máxima profundidad de campo, desde la <b>mitad de la distancia al infinito</b>. H = F² / (f·d).',
    'Objetivos: <b>50 mm</b> ≈ visión humana · <b>macro</b> mínima distancia de enfoque y menor distorsión · <b>catadióptricos</b> espejos, enfoque manual, f5/f8.',
    'Mayor nitidez en aperturas <b>intermedias (f8, f11)</b>; proteger con filtro <b>UV/skylight</b>.',
    'Trípode: <b>cuerpo, rótula y zapata</b>. Rótulas: 3D (barridos), bola (estática), joystick (cambios constantes).'
  ],
  cuadros: [
    { t: 'Modos de cámara', h: ['Modo', 'Eliges', 'Calcula la cámara', 'Útil para'], r: [
      ['Automático', '—', 'Todo', 'Comodidad, sin creatividad'],
      ['Av / A', 'Apertura', 'Tiempo', 'Profundidad de campo'],
      ['Tv / S', 'Tiempo', 'Apertura', 'Controlar movimiento'],
      ['Manual (M)', 'Todo', '—', 'Nocturna, flash (TTL)'] ] },
    { t: 'Profundidad de campo', h: ['Factor', 'Si aumenta…', 'Profundidad de campo'], r: [
      ['Apertura del diafragma', 'Más abierta (f/2.8)', 'Menor'],
      ['Distancia focal (zoom)', 'Más zoom', 'Menor'],
      ['Distancia a sujeto', 'Menor distancia', 'Menor'] ] },
    { t: 'Modos de enfoque', h: ['Modo', 'Funcionamiento', 'Uso'], r: [
      ['AF simple', 'Enfoca una vez y bloquea', 'Fotos estáticas'],
      ['AI Foco', 'Re-enfoca si el sujeto se mueve', 'Niños, animales'],
      ['AI Servo', 'Enfoca continuamente', 'Deportes'] ] },
    { t: 'Tipos de flash', h: ['Flash', 'Rasgos'], r: [
      ['Integrado', 'El menos potente; frontal; luz dura'],
      ['Externo portátil', 'En zapata o separado (cables/inalámbrico)'],
      ['Anular', 'Acoplado al objetivo; macro; luz difusa'],
      ['De estudio', 'A corriente; accesorios; luces de modelado'] ] }
  ],
  tree: [
    { t: 'Objetivos', c: ['Gran angular · Zoom intermedio (18-90) · Teleobjetivo', 'Mixtos · Macro · 50 mm · Descentrables · Catadióptricos'] },
    { t: 'Exposición', c: ['Apertura · Tiempo · ISO', 'Fotómetro: reflejada / incidente'] },
    { t: 'Modos', c: ['Auto · Av · Tv · M'] },
    { t: 'Enfoque', c: ['AF simple · AI Foco · AI Servo', 'Profundidad de campo · Hiperfocal · Enfoque selectivo'] },
    { t: 'Accesorios', c: ['Flash', 'Trípode: cuerpo · rótula · zapata'] }
  ],
  claves: ['exposición', 'diafragma', 'ISO', 'fotómetro', 'profundidad de campo', 'hiperfocal', 'enfoque selectivo', 'rótula', 'zapata', 'subexpuesta', 'sobreexpuesta']
});
P_(4, [
  ['f/9 → 1/250 s', 'Ejemplo: con ISO 100 y f/9 la cámara propone 1/250 s.', 'Exposición', 190],
  ['f/22 → 1/4 s', 'Al cerrar a f/22 el tiempo sube a 1/4 s para captar la misma luz.', 'Exposición', 190],
  ['Rango 18-90 mm', 'Distancia focal del zoom intermedio.', 'Objetivos', 185],
  ['500 mm = 12 cm', 'Longitud de un catadióptrico de 500 mm.', 'Objetivos', 188],
  ['3 metros', 'Con hiperfocal de 6 m la nitidez va de 3 m al infinito.', 'Hiperfocal', 198]
]);
A_(4, []);
