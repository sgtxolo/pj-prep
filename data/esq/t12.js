/* TEMA 12 · Protección de Datos Personales */
E_(12, {
  intro: 'RGPD, LOPDGDD (LO 3/2018) y LOPDP (LO 7/2021), videovigilancia (LOPDP, LOV, LECrim), PNR (LO 1/2020), información financiera (LO 9/2022) y responsabilidad por uso indebido de datos.',
  must: [
    '<b>Art. 18.4 CE</b>: protección de datos, derecho <b>autónomo</b> (no está en el 18.1: honor, intimidad, propia imagen).',
    '<b>LOPDGDD (LO 3/2018)</b> no se aplica (art. 2.2) a los tratamientos con fines penales: rige la <b>LOPDP (LO 7/2021, 26 mayo)</b>; la LOPDGDD solo <b>supletoria</b>.',
    'LOPDP: conservación máx. general <b>20 años</b>; revisión cada <b>3 años</b>. Registro de actividades y de operaciones; evaluación de impacto; DPD obligatorio (salvo fines jurisdiccionales).',
    'Móviles: autorización del <b>Delegado o Subdelegado del Gobierno</b>, máx. <b>1 mes</b> prorrogable por otro. Grabación con indicios de delito: a disposición judicial en <b>72 horas</b>. Destrucción en <b>3 meses</b> salvo excepciones.',
    'Videovigilancia: <b>proporcionalidad</b> (idoneidad + intervención mínima, art. 6.3 LOV), <b>peligro concreto</b> en móviles, <b>minimización</b>. No interior de viviendas sin consentimiento o autorización judicial.',
    'LECrim: <b>282</b>, <b>588 quater a) y d)</b>, <b>588 quinquies a)</b>. Imagen en espacio público: sin autorización judicial. Imagen + comunicación oral: <b>autorización judicial</b>. Circular FGE <b>4/2019</b>.',
    'Secreto sumario: <b>art. 301</b> y <b>302 LECrim</b> (secreto por auto, máx. <b>1 mes</b> prorrogable). Agente encubierto: identidad <b>6 meses</b> prorrogables (282 bis).',
    'Materias clasificadas (Ley <b>9/1968</b>): <b>secreto y reservado</b>; ANPIC (Director del CNI); HPS <b>5 años</b>.',
    '<b>PNR (LO 1/2020)</b>: UIP en el CITCO; conservación <b>5 años</b>; enmascaramiento a los <b>6 meses</b>; AEPD autoridad de control; delitos graves ≥ <b>3 años</b>.',
    '<b>LO 9/2022</b> (Directiva 2019/1153): acceso directo al <b>FTF</b> sin autorización judicial en delitos graves; el FTF no contiene saldos ni movimientos; titular SEPBLAC; entidades reportan en <b>7 días hábiles</b>.',
    'Arts. <b>197.2</b> y <b>198 CP</b>; acceso indebido = <b>falta muy grave</b> disciplinaria.'
  ],
  cuadros: [
    { t: 'Normas de protección de datos', h: ['Norma', 'Objeto'], r: [
      ['RGPD (UE) 2016/679', 'Régimen general'],
      ['LOPDGDD (LO 3/2018)', 'Adapta el RGPD; excluye tratamientos penales (art. 2.2)'],
      ['Directiva (UE) 2016/680', 'Protección en prevención e investigación penal'],
      ['LOPDP (LO 7/2021)', 'Transpone la Directiva 2016/680'],
      ['LO 4/1997 (LOV)', 'Videocámaras en lugares públicos (supletoria)'],
      ['LO 1/2020', 'PNR (pasajeros aéreos)'],
      ['LO 9/2022', 'Información financiera; FTF'] ] },
    { t: 'Plazos clave', h: ['Plazo', 'Qué'], r: [
      ['20 años', 'Conservación máxima general (LOPDP)'],
      ['3 años', 'Revisión de la necesidad de conservar'],
      ['1 mes + 1', 'Cámaras móviles (Delegado/Subdelegado)'],
      ['72 horas', 'Poner a disposición judicial la grabación con indicios de delito'],
      ['3 meses', 'Destrucción de grabaciones'],
      ['5 años / 6 meses', 'PNR: conservación / enmascaramiento'],
      ['7 días hábiles', 'Entidades declaran al FTF'] ] },
    { t: 'Autoridades', h: ['Autoridad', 'Papel'], r: [
      ['AEPD y agencias autonómicas', 'Autoridades de protección de datos'],
      ['CGPJ y FGE', 'Supervisan tratamientos con fines jurisdiccionales'],
      ['ANPIC / ONS', 'Información clasificada (Director del CNI)'],
      ['UIP (CITCO)', 'Datos PNR'],
      ['SEPBLAC', 'UIF; titular del FTF'] ] }
  ],
  tree: [
    { t: 'Marco', c: ['RGPD', 'LOPDGDD', 'LOPDP'] },
    { t: 'Videovigilancia', c: ['LOPDP 15-19', 'LOV', 'LECrim 282, 588 quater, 588 quinquies'] },
    { t: 'Datos especiales', c: ['Secretos oficiales', 'PNR', 'Información financiera (FTF)'] },
    { t: 'Responsabilidad', c: ['197.2 CP', '198 CP', 'Falta muy grave'] }
  ],
  claves: ['LOPDP', 'LOPDGDD', 'responsabilidad proactiva', 'proporcionalidad', 'peligro concreto', 'minimización', 'PNR', 'UIP', 'FTF', 'SEPBLAC', 'ANPIC', 'secreto y reservado']
});
P_(12, [
  ['20 años', 'Plazo máximo general de conservación de datos (LOPDP).', 'LOPDP', 357],
  ['3 años', 'Revisión de la necesidad de conservar, limitar o suprimir datos.', 'LOPDP', 358],
  ['1 mes (+1 mes)', 'Autorización de videocámaras móviles; nunca indefinida.', 'LOPDP', 359],
  ['72 horas', 'Poner a disposición judicial la grabación con hechos delictivos.', 'LOPDP', 359],
  ['3 meses', 'Destrucción de grabaciones salvo investigación o procedimiento.', 'LOPDP', 359],
  ['1 mes prorrogable', 'Secreto del sumario por auto (art. 302 LECrim).', 'LECrim', 364],
  ['6 meses', 'Identidad supuesta del agente encubierto (prorrogable).', 'Art. 282 bis LECrim', 365],
  ['5 años', 'Habilitación personal de seguridad (HPS); conservación PNR.', 'Ley 9/1968 · LO 1/2020', 367],
  ['6 meses', 'Enmascaramiento de datos PNR.', 'LO 1/2020', 381],
  ['7 días hábiles', 'Entidades reportan aperturas y cancelaciones al FTF.', 'LO 9/2022', 383]
]);
A_(12, [
  ['Delegado o Subdelegado del Gobierno', 'Autoriza videocámaras móviles (máx. 1 mes prorrogable).', 'LOPDP', 358],
  ['Agencia Española de Protección de Datos', 'Autoridad de protección de datos y de control PNR.', 'LOPDP · LO 1/2020', 361],
  ['CGPJ y Fiscalía General del Estado', 'Supervisan el tratamiento con fines jurisdiccionales.', 'LOPDP', 365],
  ['ANPIC', 'Autoridad Nacional para la Protección de la Información Clasificada (Director del CNI).', 'Ley 9/1968', 366],
  ['Consejo de Ministros', 'Clasifica y desclasifica materias (junto a otros).', 'Ley 9/1968', 366],
  ['UIP / CITCO', 'Recibe y trata datos PNR.', 'LO 1/2020', 380],
  ['SEPBLAC', 'Unidad de Inteligencia Financiera; titular del FTF.', 'LO 9/2022', 383],
  ['Secretaría de Estado de Seguridad', 'Matrículas por seguridad nacional; clasifica infraestructuras estratégicas.', 'LOPDP · RD 704/2011', 363]
]);
