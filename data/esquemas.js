/* Esquemas, cuadros, plazos y autoridades por tema.
   PLAZOS / AUTORIDADES: {t: tema, k: plazo/autoridad, d: qué (html), n: norma, p: página pdf} */
window.PJ = window.PJ || {};
PJ.ESQ = {};
PJ.PLAZOS = [];
PJ.AUTORIDADES = [];
const E_ = (t, o) => { PJ.ESQ[t] = o; };
const P_ = (t, rows) => rows.forEach(([k, d, n, p]) => PJ.PLAZOS.push({ t, k, d, n, p }));
const A_ = (t, rows) => rows.forEach(([k, d, n, p]) => PJ.AUTORIDADES.push({ t, k, d, n, p }));

/* ===================== TEMA 1 ===================== */
E_(1, {
  intro: 'Marco normativo, composición, funciones, tipos, dependencia y coordinación de la Policía Judicial + OG 27/2021 de la Guardia Civil.',
  must: [
    '<b>Art. 126 CE</b>: la PJ depende de <b>Jueces, Tribunales y Ministerio Fiscal</b> en la <b>averiguación del delito y descubrimiento y aseguramiento del delincuente</b>.',
    'Normas: <b>LOPJ arts. 547-550</b> · <b>LOFCS Cap. V Tít. II (arts. 29-36)</b> · <b>LECrim arts. 282-298</b> (Tít. III Libro II) · <b>RD 769/1987</b> (RDPJ).',
    '<b>PJ genérica</b> = todos los miembros de las FCS. <b>PJ específica</b> = integrados en Unidades de PJ. Única diferencia: <b>especialización en técnicas de investigación</b>.',
    '<b>Art. 282 LECrim</b>: dar cuenta a Juez y Fiscal <b>sin dejar transcurrir más de 24 horas</b>.',
    'Conflicto orgánico vs funcional en cuestiones técnicas → prevalece la <b>funcional</b> (art. 11 RDPJ).',
    'Agentes de PJ = <b>comisionados</b>: requieren auxilio. Autoridad que lo niega → <b>denegación de auxilio (412 CP)</b>; particular → no es delito (salvo omisión socorro).',
    '<b>CNCPJ</b>: reunión <b>trimestral</b>, la preside el <b>Presidente del TS y CGPJ</b>. <b>Comisión Provincial</b>: <b>mensual</b>, la preside el <b>Presidente de la Audiencia Provincial</b>.',
    'Comisión Provincial informa <b>preceptivo y vinculante</b> la <b>remoción</b> de funcionarios de Unidades adscritas; solo <b>preceptivo</b> las peticiones de adscripción.',
    'Conflicto entre FCSE: se hace cargo quien hizo las <b>primeras actuaciones</b> hasta que resuelva el <b>Subdelegado del Gobierno</b> (salvo mandato judicial/fiscal, art. 11.4 LOFCS).',
    'Policía local y autonómica: <b>colaboradoras</b> (art. 29.2 LOFCS). Policía militar y seguridad privada: <b>NO son PJ</b>. DAVA: PJ <b>genérica</b> (Acuerdo TS 14/11/2003).',
    '<b>OG 27/2021</b> (9-sep-2021, vigor 1-abr-2022): Jefatura PJ (oficial general) → <b>UTPJ, UCO y SECRIM</b> (coroneles). Servidumbre PJU <b>4 años</b>; mantenimiento máx. <b>10 años</b>; recuperación en <b>2 años</b>.'
  ],
  cuadros: [
    { t: 'Normas reguladoras', h: ['Norma', 'Dónde', 'Clave'], r: [
      ['Constitución', 'Art. 126 (expreso) · 104, 118, 124, 149.1.29º (tácito)', 'Dependencia funcional de Jueces, Tribunales y MF'],
      ['LO 6/1985 LOPJ', 'Arts. 547-550 (Tít. III Libro VII)', 'Carácter auxiliar, 2 tipos de PJ, exclusividad'],
      ['LO 2/1986 LOFCS', 'Cap. V Tít. II · arts. 29-36 (8 arts.)', 'Organiza Ministerio del Interior; formación; comisionados'],
      ['LECrim', 'Arts. 282-298 (Tít. III Libro II "Del sumario")', 'Funciones (282) · composición (283)'],
      ['RD 769/1987 RDPJ', 'Íntegro', 'Novedad: Comisiones de Coordinación'],
      ['OG 27/2021 GC', 'Especialidades PJ y Criminalística', 'Jefatura PJ: UTPJ · UCO · SECRIM'] ] },
    { t: 'Tipos de Policía Judicial', h: ['Tipo', 'Quién', 'Qué hace'], r: [
      ['Genérica', 'Todos los miembros de las FCS (3 niveles)', 'Primeras diligencias de prevención, dar cuenta ≤24 h; transitoriamente y por urgencia diligencias concretas (art. 3 RDPJ)'],
      ['Específica', 'Unidades de PJ (orgánicas y adscritas)', 'Investigación con carácter permanente y especial (art. 18 RDPJ), exclusividad'],
      ['Unidades adscritas', 'Parte de la Unidad orgánica, en sedes judiciales (art. 30.2 LOFCS)', 'Inspecciones oculares, informes periciales urgentes (incluso verbales), levantamiento de cadáveres…'] ] },
    { t: '¿Quién es PJ y quién no?', h: ['Colectivo', 'Carácter'], r: [
      ['Guardia Civil y Policía Nacional', 'Genérica + específica en todo el territorio nacional'],
      ['Policías autonómicas (Mossos, Ertzaintza, Foral)', 'Específica según CNCPJ 15/07/2015, solo en su territorio'],
      ['Policías locales', 'Genérica; colaboradoras. Específica solo vía Convenio MIR-FEMP 20/02/2007'],
      ['DAVA (Vigilancia Aduanera)', 'Genérica (Acuerdo Pleno TS 14/11/2003)'],
      ['Agentes forestales (Ley 43/2003)', 'Genérica: primeras diligencias de prevención'],
      ['Servicios de información', 'Genérica, no específica (falta titulación)'],
      ['CNI (Ley 11/2002)', 'NO, ni siquiera genérica'],
      ['Policía militar', 'NO, en ningún caso'],
      ['Seguridad privada (Ley 5/2014)', 'NO; detiene como particular y entrega a las FCS'] ] },
    { t: 'Comisiones de coordinación (RDPJ)', h: ['', 'Nacional (CNCPJ)', 'Provincial'], r: [
      ['Preside', 'Presidente TS y CGPJ (si asiste)', 'Presidente de la Audiencia Provincial'],
      ['Reuniones', 'Al menos trimestral', 'Mensual'],
      ['Miembros', 'Ministros de Justicia e Interior, FGE, SES, vocal CGPJ, Magistrado, representante CCAA con policía', 'Fiscal Jefe, Juez Decano, Jefes UOPJ PN y GC, responsable autonómico'],
      ['Apoyo', 'Comité Técnico (art. 35 RDPJ)', '+ Jefes de Comandancia y Comisario provincial (acuerdo 1989)'] ] }
  ],
  tree: [
    { t: 'Marco normativo', c: ['CE 126 · LOPJ 547-550 · LOFCS 29-36 · LECrim 282-298 · RD 769/1987'] },
    { t: 'Composición', c: ['Art. 283 LECrim (enunciativo, vigente)', 'FCSE · Autonómicas · Locales (Convenio FEMP)', 'Fuera de FCS: P. Militar ✗, Seguridad privada ✗, DAVA ✓ genérica, Información ✓ genérica, CNI ✗, Forestales ✓ genérica'] },
    { t: 'Funciones', c: ['Prevención → policía de seguridad (no es PJ estricta, art. 33 LOFCS)', 'Investigación → art. 282 LECrim y art. 549 LOPJ'] },
    { t: 'Dependencia', c: ['Orgánica: Ministerio del Interior → mandos', 'Funcional: Jueces, Tribunales, MF (prevalece en lo técnico)', 'Fase preprocesal: Ministerio Fiscal (art. 20 RDPJ) → Diligencias de Investigación'] },
    { t: 'Coordinación', c: ['CNCPJ · Comité Técnico · Comisiones Provinciales', 'Conflictos: siempre a favor de PJ específica; FCSE → Subdelegado; estatal + autonómica → dirige la estatal'] },
    { t: 'OG 27/2021', c: ['Jefatura PJ (oficial general)', 'UTPJ (Coronel) · UCO (Coronel, ECO) · SECRIM (Coronel)', 'Territorial: UPJZ · UOPJ (Comandancia) · ETPJ · Laboratorios'] }
  ],
  claves: ['dependencia funcional', 'comisionado', 'exclusividad', 'genérica / específica', 'unidades adscritas', '24 horas', 'colaborador', 'Subdelegado del Gobierno', 'preceptivo y vinculante', 'trimestral / mensual']
});
P_(1, [
  ['24 horas (máx.)', 'Participar las diligencias a la Autoridad Judicial y al Ministerio Fiscal (no conviene agotarlo).', 'Art. 282 LECrim', 28],
  ['Seguidamente', 'Dar cuenta a autoridad judicial y fiscal tras la detención de los responsables.', 'Art. 549 a) LOPJ', 29],
  ['Inmediata (≤24 h)', 'La PJ genérica da cuenta a Juez o Fiscal de las primeras diligencias.', 'PJ genérica · RDPJ', 32],
  ['Hasta fin de investigación', 'Los agentes no pueden ser removidos hasta que finalice la investigación o la fase procesal, salvo autorización del juez/fiscal.', 'LOPJ · RDPJ', 30],
  ['Trimestral', 'Reunión mínima de la Comisión Nacional de Coordinación de PJ.', 'RDPJ', 44],
  ['Mensual', 'Reunión de las Comisiones Provinciales de Coordinación de PJ.', 'RDPJ', 46],
  ['De inmediato', 'La policía local comunica a la UPJ estatal cuando la investigación desborda el término municipal (cesa en la investigación).', 'Convenio MIR-FEMP', 18],
  ['Inmediatamente', 'La Fiscalía recurre resoluciones que habiliten a policías autonómicas/locales fuera de su ámbito.', 'CNCPJ 15/07/2015', 16],
  ['Lo antes posible', 'Seguridad privada comunica hechos delictivos a las FCS.', 'Ley 5/2014', 21],
  ['Más de 6 años', 'Tardó el legislador en desarrollar el art. 126 CE (LOPJ 1985).', 'LO 6/1985', 7],
  ['4 años', 'Servidumbre tras obtener la cualificación PJU.', 'Art. 10 OG 27/2021', 56],
  ['10 años (máx.)', 'Periodicidad del mantenimiento de la cualificación PJU y vigencia de cualificaciones homologadas.', 'Art. 8.2 y DA 3ª OG 27/2021', 55],
  ['5 años', 'No cumplir la edad de pase a la reserva en los 5 años siguientes a la convocatoria (suboficiales, cabos y guardias).', 'Art. 7.3 OG 27/2021', 55],
  ['2 años', 'Plazo para solicitar pruebas de recuperación de la cualificación tras la notificación de la pérdida.', 'Art. 30.1 OG 27/2021', 58],
  ['2 años de servicio', 'Para homologar la cualificación en criminalística.', 'DA 2ª OG 27/2021', 66],
  ['12 meses', 'Jornadas de homologación en criminalística y propuesta de modificación del manual de PJ.', 'DA 2ª y DF 1ª OG 27/2021', 66],
  ['1 abril 2022', 'Fin del periodo transitorio y entrada en vigor de la OG 27/2021.', 'OG 27/2021', 68],
  ['1,5 agentes / 1.000 hab.', 'Tasa mínima de policía local para el Convenio MIR-FEMP.', 'Convenio 20/02/2007', 19]
]);
A_(1, [
  ['Jueces, Tribunales y Ministerio Fiscal', 'Dependencia <b>funcional</b> de la PJ en la averiguación del delito y aseguramiento del delincuente.', 'Art. 126 CE', 6],
  ['Ministerio del Interior', 'Organiza las Unidades de PJ (dependencia <b>orgánica</b>) y acuerda las adscripciones.', 'LOFCS', 10],
  ['CGPJ / Fiscal General del Estado', 'Deben ser <b>oídos</b> (informe favorable) para adscribir unidades a Juzgados/Tribunales o Fiscalías; pueden instarla.', 'Art. 30.2 LOFCS', 35],
  ['Ministerio Fiscal', 'Dirige la fase preprocesal (art. 20 RDPJ) → Diligencias de Investigación; da instrucciones generales o particulares (art. 773.1 LECrim).', 'RDPJ · LECrim', 39],
  ['Fiscales Superiores', 'Instrucciones generales a las UPJ de una CCAA en asuntos que afecten a varias provincias.', 'Circular FGE', 41],
  ['Fiscal de Sala', 'Coordina instrucciones generales sobre delitos de una especialidad.', 'Circular FGE', 41],
  ['Subdelegado del Gobierno', 'Resuelve conflictos entre FCSE (salvo mandato judicial o fiscal).', 'Art. 11.4 LOFCS', 48],
  ['Delegado / Subdelegado del Gobierno', 'Puede ordenar que el cuerpo estatal asuma la investigación de la policía local (Convenio).', 'Convenio MIR-FEMP', 18],
  ['Secretaría de Estado de Seguridad', 'Firma los acuerdos específicos del Convenio con cada municipio.', 'Convenio MIR-FEMP', 17],
  ['Presidente del TS y del CGPJ', 'Preside la CNCPJ (si asiste). Puede delegar en un Magistrado de la Sala 2ª.', 'RDPJ', 44],
  ['Comité Técnico de PJ', 'Suple el funcionamiento de la CNCPJ (art. 35 RDPJ): estudio, apoyo, asesoramiento y propuesta.', 'RDPJ', 45],
  ['Presidente de la Audiencia Provincial', 'Preside la Comisión Provincial de Coordinación de PJ.', 'RDPJ', 46],
  ['Comisión Provincial de Coordinación', 'Informe preceptivo y vinculante en la remoción de miembros de Unidades adscritas; se le participan tareas no PJ.', 'RDPJ arts. 19 y 34', 46],
  ['Magistrado del Tribunal Supremo', 'Ejerce el control judicial previo del CNI.', 'LO 2/2002', 26],
  ['Centro de Estudios Jurídicos (Mº Justicia)', 'Fase judicial de la formación y diploma de especialista en PJ.', 'Art. 39 RDPJ', 34],
  ['Dirección Adjunta Operativa (DAO)', 'Aprueba el manual de PJ; crea/suprime ECO y áreas; fija la orgánica de las UPJZ.', 'OG 27/2021', 52],
  ['Oficial general', 'Mando de la Jefatura de Policía Judicial.', 'Art. 31 OG 27/2021', 58],
  ['Coronel', 'Mando de la UTPJ, de la UCO y del Servicio de Criminalística.', 'Arts. 34-36 OG 27/2021', 60],
  ['Jefatura de la UCO', 'Dependencia orgánica y funcional de los ECO.', 'Art. 35.3 OG 27/2021', 62]
]);

/* ===================== TEMA 2 ===================== */
E_(2, {
  intro: 'El atestado: concepto, valor, estructura (inicio · trámite · investigación · finalización), detención y derechos, Habeas Corpus, víctimas y medidas de investigación tecnológica (LO 13/2015).',
  must: [
    '<b>Art. 292 LECrim</b>: la PJ instruye <b>ATESTADO</b> de las diligencias que practique. <b>Art. 297</b>: valor de <b>denuncia</b>. Es <b>documento público</b>.',
    '<b>Art. 772.2 LECrim</b>: se entrega al <b>Juzgado</b> competente, con los detenidos, y <b>copia al Ministerio Fiscal</b>.',
    'Instructor <b>imprescindible</b>; secretario <b>contingente</b>. Las <b>actas</b> las firman todos los intervinientes.',
    '<b>Detención</b>: máx. <b>72 h</b> (art. 17.2 CE / 520 LECrim) · <b>menor 24 h</b> · abogado en <b>3 h</b> desde el encargo · llamada <b>5 min</b>.',
    '<b>Incomunicación</b>: la acuerda el <b>Juez por auto</b>; si la insta la policía, restricción provisional máx. <b>24 h</b> hasta que el juez resuelva.',
    '<b>OEDE</b>: a disposición judicial en <b>72 h</b> (menores desde 14 años: <b>24 h</b>).',
    '<b>Habeas Corpus (LO 6/1984)</b>: procedimiento especial y sumario; sin formalidad; si lo insta un menor, atestado independiente ("pieza separada").',
    '<b>Errores</b>: NUNCA tachaduras → <b>diligencia de corrección</b>. Cambio de instructor → diligencia con su <b>aceptación</b>.',
    '<b>Detenido</b>: puede no declarar e incluso mentir; preguntas <b>directas</b>, nunca <b>capciosas ni sugestivas</b> (389); la confesión no exime de investigar (406.1).',
    '<b>Reconocimiento fotográfico</b> = actuación previa de investigación (sin abogado, salvo detenido). <b>Rueda</b> = diligencia de identificación (con abogado), ≥ <b>5</b> personas, en colectivos el <b>doble</b>.',
    '<b>Desnudo integral</b> solo a <b>detenidos</b>, motivado en acuerdo escrito. <b>Radiología</b> sin consentimiento → <b>autorización judicial</b> + abogado presente.',
    '<b>Medidas tecnológicas</b>: principios de <b>especialidad, idoneidad, excepcionalidad, necesidad y proporcionalidad</b>. Telefónica/postal/balizas: <b>3 meses → 18 meses</b>. Registro remoto: <b>1 mes → 3 meses</b>.'
  ],
  cuadros: [
    { t: 'Estructura del atestado', h: ['Bloque', 'Contenido'], r: [
      ['Inicio', 'Comparecencia, denuncia de particular, de oficio, por orden judicial/fiscal'],
      ['Trámite', 'Detención e información de derechos, víctimas (Acta + Anexos I-V), comisiones, corrección de errores, cambio de instructor, agentes/detenidos/efectos'],
      ['Investigación', 'Manifestaciones, ITO, reconocimientos, registros corporales, ADN, medidas tecnológicas, informe, entrada y registro'],
      ['Finalización', 'Diligencia anexando…, de trascripción, cierre y remisión'] ] },
    { t: 'Anexos del Acta de derechos a la víctima', h: ['Anexo', 'Víctima'], r: [
      ['I', 'Solicitud de notificación de resoluciones (art. 7 Ley 4/2015)'],
      ['II', 'Delitos violentos o sexuales'],
      ['III', 'Violencia de género'],
      ['IV', 'Trata de seres humanos'],
      ['V', 'Bandas armadas y elementos terroristas'] ] },
    { t: 'Reconocimiento fotográfico vs en rueda', h: ['', 'Fotográfico', 'En rueda'], r: [
      ['Naturaleza', 'Actuación previa de investigación', 'Diligencia de identificación (arts. 369-370 LECrim)'],
      ['Abogado', 'No (salvo que reconozca un detenido)', 'Sí, del sospechoso'],
      ['Número', 'Pluralidad (algunas SSTS: 5 por sospechoso)', '≥ 5 personas; colectivos: al menos el doble'],
      ['Uso policial', 'Habitual', 'Restrictivo'],
      ['Documento', 'Acta + diligencia', 'Acta + diligencia'] ] },
    { t: 'Registros corporales', h: ['Tipo', 'Requisitos'], r: [
      ['Cacheo superficial', 'Menor injerencia. Sin anuencia. Informar del motivo y constancia del agente. Mismo sexo.'],
      ['Desnudo integral', 'Solo detenidos. Fin protector + indagatorio. Acuerdo escrito motivado. No haya medio menos invasivo.'],
      ['Cavidades / radiología', 'Voluntario: sin derechos ni letrado. Negativa: detener (tráfico de drogas) + autorización judicial + abogado presente.'],
      ['ADN (LO 10/2007)', 'Consentimiento con letrado si está detenido (Acuerdo TS 24-9-2014); negativa → orden judicial.'] ] },
    { t: 'Medidas de investigación tecnológica', h: ['Medida', 'Delitos', 'Duración', 'Urgencia'], r: [
      ['Interceptación telefónica/telemática', 'Dolosos ≥3 años · organización · terrorismo · medios informáticos', '3 m → 18 m', 'Ministro Interior / SES (terrorismo): juez en 24 h, resuelve en 72 h'],
      ['Correspondencia postal', 'Dolosos ≥3 años · organización · terrorismo', '3 m → 18 m', 'Igual: 24 h / 72 h'],
      ['Comunicaciones orales directas', 'Dolosos ≥3 años · organización · terrorismo', 'Encuentros concretos', '—'],
      ['Imágenes en lugar público', 'Sin autorización judicial', '—', '—'],
      ['Balizas / seguimiento', 'Autorización judicial', '3 m → 18 m', 'Comunicar en 24 h'],
      ['Dispositivos de almacenamiento', 'Autorización expresa', '—', 'Informar en 24 h'],
      ['Registro remoto', 'Organización · terrorismo · menores · Constitución/defensa · informáticos', '1 m → 3 m', '—'],
      ['Conservación de datos', 'Requerimiento PJ', '90 días → 180', '—'] ] }
  ],
  tree: [
    { t: 'El atestado', c: ['Art. 292 LECrim · valor de denuncia (297)', 'Documento público · entrega al Juzgado + copia MF (772.2)', 'Instructor (imprescindible) · Secretario (contingente)'] },
    { t: 'Detención', c: ['72 h máx. · menor 24 h', 'Derechos art. 520 LECrim · abogado 3 h · llamada 5 min', 'Incomunicación: auto judicial; provisional 24 h', 'OEDE: 72 h / menores 24 h', 'Habeas Corpus LO 6/1984'] },
    { t: 'Víctimas', c: ['Ley 4/2015 Estatuto de la víctima', 'Acta de información de derechos + Anexos I-V', 'Menores: LO 8/2021 → evitar declaración; si es necesaria, una sola vez y grabada'] },
    { t: 'Investigación', c: ['Detenido (arts. 385-409)', 'Testigos (435-444)', 'ITO: inmediatez, precisión, minuciosidad', 'Reconocimientos', 'Registros corporales y ADN', 'LO 13/2015: art. 588 bis y ss.', 'Diligencia de informe (iter criminis, sin calificaciones jurídicas)'] },
    { t: 'Finalización', c: ['Pone fin al atestado, no a la investigación', 'Anexos y transcripciones', 'Diligencias ampliatorias'] }
  ],
  claves: ['atestado', 'documento público', 'nunca tachaduras', 'capciosas / sugestivas', 'actuación previa de investigación', 'diligencia de identificación', 'solo detenidos', 'autorización judicial', '24 horas / 72 horas', '3 meses → 18 meses', '1 mes → 3 meses', '90 → 180 días']
});
P_(2, [
  ['72 horas (máx.)', 'Duración máxima de la detención preventiva: libertad o disposición judicial.', 'Art. 17.2 CE · 520 LECrim', 81],
  ['24 horas', 'Plazo máximo para poner al menor detenido en libertad o a disposición del Fiscal de Menores.', 'LORPM', 81],
  ['3 horas', 'Plazo máximo para que el abogado acuda desde la recepción del encargo.', 'Art. 520.5 LECrim', 84],
  ['5 minutos', 'Duración máxima de la llamada telefónica del detenido.', 'Art. 520.2 LECrim', 90],
  ['24 horas', 'Restricción provisional de derechos (incomunicación) instada por la policía hasta que el juez resuelva.', 'Art. 527 LECrim', 89],
  ['72 h / 24 h menores', 'Puesta a disposición judicial del detenido por OEDE (menores desde 14 años: 24 h).', 'Ley 23/2014', 86],
  ['7 días', 'Primer requerimiento a la compañía telefónica para facilitar titularidad/número.', 'CNCPJ 3-4-2017', 121],
  ['24 h / 72 h', 'Interceptación telefónica o postal urgente (terrorismo): comunicar al juez en 24 h; confirma o revoca en 72 h desde que se ordenó.', 'Arts. 579 y 588 ter d LECrim', 119],
  ['3 meses → 18 meses', 'Interceptación telefónica/telemática, observación postal y dispositivos de seguimiento.', 'LECrim (LO 13/2015)', 119],
  ['1 mes → 3 meses', 'Registros remotos sobre equipos informáticos.', 'Art. 588 septies c LECrim', 129],
  ['24 horas', 'Comunicar al juez la colocación urgente de balizas o el examen urgente de dispositivos incautados.', 'Arts. 588 quinquies b y sexies c', 127],
  ['90 días → 180', 'Conservación de datos requerida por la PJ hasta obtener autorización judicial (una sola prórroga).', 'Art. 588 octies LECrim', 128],
  ['72 horas', 'Informe motivado por videocámaras móviles en urgencia máxima / entrega al Juzgado de grabaciones con hechos delictivos.', 'LO 4/1997', 125],
  ['200 a 5.000 €', 'Multa al testigo que no concurre al primer llamamiento judicial.', 'Art. 420 LECrim', 105]
]);
A_(2, [
  ['Juzgado competente', 'Recibe el atestado y los detenidos.', 'Art. 772.2 LECrim', 70],
  ['Ministerio Fiscal', 'Recibe copia del atestado.', 'Art. 772.2 LECrim', 70],
  ['Instructor', 'Figura imprescindible del atestado; motiva el desnudo integral en acuerdo escrito.', 'Atestado', 71],
  ['Juez (auto)', 'Acuerda la incomunicación o restricción de derechos del detenido.', 'Art. 527 LECrim', 89],
  ['Juez de Instrucción', 'Resuelve el Habeas Corpus.', 'LO 6/1984', 95],
  ['Ministro del Interior / Secretario de Estado de Seguridad', 'Ordenan, por urgencia en terrorismo, la interceptación de comunicaciones y la observación de correspondencia.', 'Arts. 579.3 y 588 ter d LECrim', 119],
  ['Juez competente', 'Autoriza medidas tecnológicas, registro de dispositivos y continuación ante hallazgos casuales.', 'LO 13/2015', 120],
  ['Juez', 'Abre la correspondencia en presencia del interesado.', 'Art. 579 LECrim', 123],
  ['Administrador de Correos', 'Destinatario del Auto de detención y registro de correspondencia.', 'LECrim', 123],
  ['Delegado del Gobierno', 'Autoriza la instalación de videocámaras fijas.', 'LO 4/1997', 125],
  ['CNCPJ', 'Criterios sobre reconocimientos, registros corporales, volcado de discos sin Secretario (16-10-2014) y requerimientos a compañías (3-4-2017).', 'CNCPJ', 109],
  ['Profesional de la medicina', 'Practica la exploración de cavidades conforme a la lex artis.', 'STS 1330/2000', 113]
]);
