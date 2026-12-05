/* TEMA 3 · Derecho Procesal Penal */
E_(3, {
  intro: 'Organización de los tribunales penales, periciales, Ministerio Fiscal, principios del proceso, competencia, partes, denuncia y querella, y fases del proceso penal.',
  must: [
    '<b>Art. 24.1 CE</b>: tutela judicial efectiva sin indefensión. <b>Art. 117.3 CE</b>: potestad jurisdiccional = juzgar y hacer ejecutar lo juzgado.',
    '<b>Partido judicial</b>: única circunscripción propia de la LOPJ. <b>Tribunal de Instancia</b> por partido (art. 84 LOPJ), con sede en la capital.',
    '<b>Jueces de Paz</b>: nombrados por <b>4 años</b> por la Sala de Gobierno del TSJ, a propuesta del Ayuntamiento.',
    '<b>Competencia objetiva</b>: delitos leves → Instrucción · pena ≤ <b>5 años</b> → Juzgado de lo Penal · pena &gt; <b>5 años</b> → Audiencia Provincial.',
    '<b>Aforados</b>: TS (Presidente del Gobierno, ministros, diputados y senadores…). Delitos de FCSE en ejercicio de funciones → <b>Audiencia Provincial</b>.',
    '<b>Fuero preferente</b>: lugar de comisión (teoría del <b>resultado</b>). Subsidiarios art. 15: pruebas → detención → residencia → noticia. VioGén: <b>domicilio de la víctima</b>.',
    '<b>Principios</b>: legalidad, presunción de inocencia, contradicción, igualdad, <b>acusatorio</b>, oportunidad, publicidad, oralidad, inmediación, celeridad, concentración.',
    '<b>Fiscalías especiales</b>: Antidroga (Ley <b>5/1988</b>, art. 19.3 EOMF) · Anticorrupción (Ley <b>10/1995</b>, art. 19.4 EOMF).',
    '<b>Denuncia</b>: escrita o verbal; Juzgado incompetente remite en <b>3 días</b>. Testigos presenciales obligados a denunciar (multa). Exentos: abogados, procuradores y eclesiásticos (art. 263).',
    '<b>Querella</b>: por procurador y letrado (art. 277); fianza solo en popular y de extranjeros. Fiscal debe querellarse en delitos contra la libertad sexual y Hacienda.',
    '<b>Procedimiento abreviado</b>: PJ cita al ofendido de inmediato o en las <b>24 horas</b> siguientes a la remisión del atestado.',
    '<b>Fases</b>: instrucción → intermedia → juicio oral (tribunal distinto del instructor) → sentencia.'
  ],
  cuadros: [
    { t: 'Órganos penales y competencia', h: ['Órgano', 'Conoce de'], r: [
      ['Juzgado de Paz', 'Asuntos que atribuya la ley; actuaciones de prevención'],
      ['Sección de Instrucción', 'Instrucción de delitos; delitos leves; habeas corpus; internamiento de extranjeros'],
      ['Sección de lo Penal', 'Enjuicia penas privativas ≤ 5 años; multa cualquier cuantía; otras penas ≤ 10 años'],
      ['Audiencia Provincial', 'Delitos con pena &gt; 5 años; recursos contra Instrucción y Penal'],
      ['TSJ (Sala Civil y Penal)', 'Aforados autonómicos; apelación contra AP; competencias entre órganos'],
      ['Audiencia Nacional', 'Terrorismo, falsificación de moneda organizada, narcotráfico organizado multi-provincia, delitos en el extranjero'],
      ['Tribunal Supremo (Sala 2ª)', 'Aforados; casación; revisión; ilegalización de partidos'] ] },
    { t: 'Partes acusadoras', h: ['Parte', 'Rasgos'], r: [
      ['Ministerio Fiscal', 'Acción penal en delitos públicos y semipúblicos; imparcialidad'],
      ['Acusación particular', 'Ofendido o perjudicado; exento de fianza; extranjeros incluidos'],
      ['Acusación popular', 'Cualquier ciudadano español (también personas jurídicas); fianza'],
      ['Acusador privado', 'Único legitimado en delitos privados (injurias y calumnias); querella obligatoria'],
      ['Abogado del Estado', 'Cuando el Estado es perjudicado'] ] },
    { t: 'Partes acusadas', h: ['Parte', 'Definición'], r: [
      ['Investigado / encausado', 'Fases iniciales; derecho a guardar silencio'],
      ['Procesado', 'Tras el auto de procesamiento (procedimiento ordinario)'],
      ['Acusado', 'Fase de juicio oral'],
      ['Responsable civil', 'Sin ser acusado, repara los daños'] ] },
    { t: 'Competencia', h: ['Tipo', 'Criterio'], r: [
      ['Objetiva', 'Persona (aforados, menores), materia y gravedad de la pena'],
      ['Funcional', 'Derivada; instrucción/enjuiciamiento y recursos devolutivos'],
      ['Territorial', 'Fueros: lugar de comisión y subsidiarios (art. 15 LECrim)'],
      ['Conexión', 'Art. 17 LECrim; mayor pena; el que primero comenzó (art. 18)'] ] }
  ],
  tree: [
    { t: 'Organización', c: ['Paz → Instancia → Audiencia Provincial → TSJ → AN → TS', 'Secciones: Instrucción, Penal, VioGén, Infancia, Menores, Vigilancia'] },
    { t: 'Peritos', c: ['Médicos forenses (IMLCF)', 'Instituto Nacional de Toxicología y Ciencias Forenses (Mº Justicia)'] },
    { t: 'Ministerio Fiscal', c: ['Art. 124 CE', 'Fiscalía Antidroga · Anticorrupción · AN'] },
    { t: 'Principios', c: ['Legalidad · Presunción de inocencia · Contradicción · Igualdad', 'Acusatorio · Oportunidad · Publicidad · Oralidad', 'Inmediación · Celeridad · Concentración'] },
    { t: 'Inicio del proceso', c: ['Denuncia (notitia criminis)', 'Querella (pública, privada)', 'De oficio (art. 308)'] },
    { t: 'Fases', c: ['Instrucción → Intermedia → Juicio oral → Sentencia'] }
  ],
  claves: ['competencia', 'aforamiento', 'fuero', 'conexidad', 'principio acusatorio', 'inmediación', 'denuncia', 'querella', 'fianza', 'noticia criminis', 'prueba anticipada']
});
P_(3, [
  ['4 años', 'Duración del nombramiento de los Jueces de Paz y sus sustitutos.', 'LOPJ', 135],
  ['3 días', 'La sentencia ha de dictarse en los tres días para los delitos (mismo día en faltas).', 'Arts. 149, 741, 203 LECrim', 154],
  ['5 años', 'Límite de la pena privativa de libertad para el enjuiciamiento por el Juzgado de lo Penal; más de 5 años → Audiencia Provincial.', 'Art. 14 LECrim', 155],
  ['10 años', 'Duración máxima de penas de distinta naturaleza enjuiciadas por lo Penal.', 'Art. 14.3 LECrim', 139],
  ['3 días', 'Plazo en que el Juzgado incompetente remite la denuncia al competente.', 'LECrim', 164],
  ['24 horas', 'Citación del ofendido por la PJ en el procedimiento abreviado, tras la remisión del atestado.', 'Art. 771 LECrim', 161]
]);
A_(3, [
  ['Juez de Paz', 'Un juez por municipio sin Tribunal de Instancia; juramento ante el Juez de 1ª Instancia e Instrucción.', 'LOPJ', 135],
  ['Sala de Gobierno del TSJ', 'Nombra a los Jueces de Paz elegidos por el Ayuntamiento.', 'LOPJ', 135],
  ['Sección de Instrucción', 'Instruye, delitos leves, habeas corpus, orden de protección de guardia.', 'Art. 88 LOPJ', 136],
  ['Sección de Violencia sobre la Mujer', 'Instrucción de violencia de género, quebrantamiento y delitos sexuales sobre mujer.', 'Art. 89 LOPJ', 136],
  ['Audiencia Provincial', 'Delitos con pena superior a 5 años y delitos de FCSE en funciones.', 'Art. 82 LOPJ', 142],
  ['Tribunal Superior de Justicia', 'Aforados autonómicos, apelación contra AP.', 'Art. 73 LOPJ', 143],
  ['Audiencia Nacional', 'Terrorismo y delitos de ámbito nacional; sede en Madrid.', 'RDL 1/1977', 144],
  ['Tribunal Supremo (Sala 2ª)', 'Aforados, casación, revisión, ilegalización de partidos.', 'LOPJ', 146],
  ['Médico forense', 'Asistencia técnica a juzgados; vigilancia de detenidos y lesionados.', 'LOPJ', 147],
  ['Instituto de Toxicología', 'Análisis toxicológicos ordenados por autoridades; adscrito al Mº de Justicia.', 'LOPJ', 148],
  ['Fiscalía Antidroga', 'Tráfico de drogas y blanqueo relacionado ante la AN; sede en Madrid.', 'Art. 19.3 EOMF', 151],
  ['Fiscalía Anticorrupción', 'Delitos económicos y de funcionarios; especial trascendencia apreciada por el FGE.', 'Art. 19.4 EOMF', 152],
  ['Abogado del Estado', 'Parte acusadora cuando el Estado es perjudicado.', 'LECrim', 161]
]);
