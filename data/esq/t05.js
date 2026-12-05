/* TEMA 5 · Lofoscopia / Dactiloscopia */
E_(5, {
  intro: 'Lofoscopia: clasificación Olóriz, lofotecnia (identidad), método numérico, puntos característicos y proceso de identificación en 5 fases (IT-ID-41).',
  must: [
    '<b>Lofotecnia</b>: estudia la <b>identidad</b> de los dibujos papilares. El último paso es el <b>cotejo</b>.',
    'Identidad = coincidencia de <b>características generales</b> (tipo Olóriz, núcleos, deltas) <b>y particulares</b> (puntos característicos).',
    'Método <b>Numérico</b>: criterio cuantitativo = <b>12 puntos</b> (regla tripartita de <b>Locard</b>). La jurisprudencia admite 8-10.',
    'Criterio cualitativo: <b>8 puntos</b> si <b>4</b> son de baja frecuencia · <b>9→3</b> · <b>10→2</b> · <b>11→1</b>.',
    'Santamaría: abrupta <b>53,4%</b>, bifurcación <b>15,1%</b>, convergencia <b>13,1%</b> → suman <b>81,6%</b>.',
    '<b>Huellas simultáneas/superpuestas</b>: se suman puntos si una tiene <b>8</b> y las demás al menos <b>6</b>.',
    '<b>Proceso</b>: Análisis → Comparación → Evaluación → Conclusión → Verificación (<b>IT-ID-41, 15-jul-2010</b>).',
    'Análisis: <b>3 niveles</b>. Primer nivel descarta; segundo nivel: puntos, cicatrices, líneas albopapilares, pliegues. <b>Tercer nivel (poroscopia/crestoscopia) no se usa</b>.',
    'Comparación: parámetros <b>topográfico, morfológico y matemático</b>. Rojo = coincidentes · Azul = discrepancias.',
    'Conclusiones: <b>Identificación · No identificación · Exclusión · No concluyente (mín. 8) · No apto</b> (&lt; 8 puntos; SAID: &lt; 10 concentrados).',
    '<b>Verificación</b> por segundo especialista independiente; si discrepan → <b>Procedimiento de Identificación discutible</b>.'
  ],
  cuadros: [
    { t: 'Umbrales de identificación', h: ['Puntos coincidentes', 'De baja frecuencia'], r: [
      ['12', 'No se exige'], ['11', '1'], ['10', '2'], ['9', '3'], ['8', '4'] ] },
    { t: 'Frecuencia de puntos (Santamaría)', h: ['Punto', 'Frecuencia'], r: [
      ['Abrupta', '53,4%'], ['Bifurcación', '15,1%'], ['Convergencia', '13,1%'], ['Fragmento', '5,4%'], ['Ojal', '4,2%'] ] },
    { t: 'Conclusiones del dictamen', h: ['Conclusión', 'Cuándo'], r: [
      ['Identificación', 'Se alcanzan los umbrales'],
      ['No identificación', 'Puntos discordantes sin explicación'],
      ['Exclusión', 'Cotejo directo con discrepancias y calidad óptima'],
      ['No concluyente', 'Coincidentes pero insuficientes (mín. 8)'],
      ['No apto', 'Sin claridad o menos de 8 puntos (SAID: 10 concentrados)'] ] }
  ],
  tree: [
    { t: 'Lofotecnia', c: ['Identidad de los dibujos papilares', 'Características generales + particulares'] },
    { t: 'Método numérico', c: ['Cuantitativo: 12 puntos (Locard)', 'Cualitativo: 8 con 4 de baja frecuencia'] },
    { t: 'Casos especiales', c: ['Huellas simultáneas', 'Huellas superpuestas'] },
    { t: 'Proceso', c: ['Análisis (3 niveles)', 'Comparación', 'Evaluación', 'Conclusión', 'Verificación'] }
  ],
  claves: ['lofotecnia', 'Olóriz', 'Locard', '12 puntos', 'baja frecuencia', 'simultáneas', 'superpuestas', 'albopapilares', 'dubitada / indubitada', 'verificación', 'exclusión']
});
P_(5, [
  ['12 puntos', 'Número de puntos característicos coincidentes para la identificación (regla general).', 'IT-ID-41 · Locard', 231],
  ['8 con 4 de baja frecuencia', 'Mínimo con criterio cualitativo (9→3, 10→2, 11→1).', 'IT-ID-41', 232],
  ['8 y 6 puntos', 'Huellas simultáneas/superpuestas: una con 8 y las demás al menos 6.', 'IT-ID-41', 233],
  ['8 puntos', 'Mínimo para resultado «no concluyente» y para ser apto en el segundo nivel.', 'IT-ID-41', 239],
  ['10 puntos concentrados', 'Mínimo en el SAID (sistema COGENT).', 'IT-ID-41', 239],
  ['15 julio 2010', 'Fecha de la IT-ID-41.', 'IT-ID-41', 230]
]);
A_(5, [
  ['Servicio de Criminalística GC', 'Trabaja con el método y proceso de la IT-ID-41; Departamento de Identificación.', 'IT-ID-41', 230],
  ['INTERPOL', 'Recomendación en la que se basa la definición del método.', 'IT-ID-41', 230],
  ['Edmond Locard', 'Regla tripartita de los 12 puntos.', 'Doctrina', 231],
  ['Florencio Santamaría', 'Estudio estadístico de frecuencia de puntos característicos.', 'DE-ID-02', 231],
  ['Director Técnico', 'Abre el Procedimiento de Identificación discutible si los dos especialistas discrepan.', 'IT-ID-41', 240],
  ['Segundo especialista', 'Realiza la fase de Verificación de forma independiente.', 'IT-ID-41', 239]
]);
