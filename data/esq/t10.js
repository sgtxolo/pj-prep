/* TEMA 10 · Desaparecidos (NTF 4/2019) */
E_(10, {
  intro: 'NTF 4/2019, de 17 de diciembre de 2019: estructura de respuesta y procedimiento ante personas desaparecidas y cadáveres sin identificar. Estados de denuncia en PDyRH y cometidos por unidades.',
  must: [
    '<b>NTF 4/2019</b> (17-dic-2019). Base de datos <b>PDyRH</b>; señalamientos en <b>BDSN</b>. Organismo nacional: <b>CNDES</b>.',
    'Estados de la denuncia: <b>activa</b>, <b>cesada</b>, <b>inconsistente</b> (faltan datos mínimos), <b>bloqueada</b> (identificación positiva post mortem).',
    'Una denuncia cesada <b>nunca se reactiva</b>: si reincide, nueva denuncia. No hay correlación directa denuncia–persona, sí denuncia–desaparición.',
    'Cese especial: voluntarias de mayores, más de <b>110 años</b>, MENAs al alcanzar mayoría de edad.',
    '<b>Receptora</b> (recoge la denuncia) ≠ <b>competente</b> (propietaria, investiga).',
    '<b>UTPJ</b>: control y seguimiento general; informa y ratifica ALERTA AMBER y ALERTA MAYOR DESAPARECIDO; contacto con CNDES.',
    '<b>SECRIM</b>: control técnico; ADN y huellas; informes periciales. <b>UCO</b>: casos de especial relevancia.',
    '<b>SIC (Área de Personas)</b>: desapariciones forzosas o con indicios de criminalidad y cadáveres sin identificar desde el primer momento.',
    '<b>ETPJ</b>: si a las <b>48 horas</b> no se localiza, asume desapariciones involuntarias y con indicios de voluntariedad.',
    '<b>Ficha-Informe Ante Mortem</b> a los <b>15 días</b> (inmediata si hay indicios de criminalidad). <b>INFOCESE</b> al localizar.',
    'Laboratorio UOPJ: Ficha-Informe de Cadáver (necrodactilares) y búsqueda en el <b>SAID</b>.'
  ],
  cuadros: [
    { t: 'Estados de la denuncia', h: ['Estado', 'Cuándo'], r: [
      ['Activa', 'Investigación no cesada; paradero desconocido'],
      ['Cesada', 'Localizada la persona / retirada / cadáver asociado a su identidad'],
      ['Inconsistente', 'Transitoria: faltan datos mínimos obligatorios'],
      ['Bloqueada', 'Temporal: identificación positiva post mortem hasta cese de BDSN'] ] },
    { t: 'Unidades y cometidos', h: ['Unidad', 'Cometido clave'], r: [
      ['UTPJ', 'Control general, alertas, CNDES, ONG'],
      ['SECRIM', 'Control técnico, ADN/huellas, peritajes'],
      ['UCO', 'Casos de especial relevancia'],
      ['PLM (UOPJ)', 'Centraliza información y administra usuarios PDyRH'],
      ['SIC-Personas', 'Forzosas/criminalidad y cadáveres; punto de contacto provincial'],
      ['Laboratorio UOPJ', 'Inspección ocular, muestras, SAID'],
      ['ETPJ', '48 h → involuntarias; PMA; punto de contacto en demarcación'] ] },
    { t: 'Plazos', h: ['Plazo', 'Qué'], r: [
      ['48 horas', 'ETPJ asume desapariciones involuntarias'],
      ['15 días', 'Ficha-Informe Ante Mortem'],
      ['110 años', 'Cese de la denuncia sin localización'] ] }
  ],
  tree: [
    { t: 'Denuncia', c: ['Activa', 'Cesada', 'Inconsistente', 'Bloqueada'] },
    { t: 'JPJ', c: ['UTPJ', 'SECRIM', 'UCO'] },
    { t: 'Comandancia', c: ['UOPJ: PLM, SIC, Laboratorio', 'ETPJ'] }
  ],
  claves: ['PDyRH', 'BDSN', 'CNDES', 'ALERTA AMBER', 'ALERTA MAYOR DESAPARECIDO', 'INFOCESE', 'Ante Mortem', 'denuncia inconsistente', 'denuncia bloqueada', 'SAID']
});
P_(10, [
  ['17 diciembre 2019', 'Fecha de la NTF 4/2019.', 'NTF 4/2019', 320],
  ['48 horas', 'Los ETPJ asumen las desapariciones involuntarias si no se localiza a la persona.', 'NTF 4/2019', 337],
  ['15 días', 'Ficha-Informe Ante Mortem de personas desaparecidas.', 'NTF 4/2019', 336],
  ['110 años', 'Edad a partir de la cual se cesa la denuncia si no se localiza.', 'NTF 4/2019', 331]
]);
A_(10, [
  ['UTPJ', 'Control y seguimiento general; ratifica alertas; contacto con CNDES.', 'NTF 4/2019', 332],
  ['SECRIM', 'Unidad coordinadora técnica: ADN, huellas, informes periciales.', 'NTF 4/2019', 333],
  ['UCO', 'Investiga o coordina casos de especial relevancia.', 'NTF 4/2019', 334],
  ['SIC (Área de Personas)', 'Investiga forzosas/criminalidad y cadáveres; punto de contacto provincial.', 'NTF 4/2019', 334],
  ['ETPJ', 'Asume involuntarias a las 48 h; forma parte del PMA.', 'NTF 4/2019', 337],
  ['CNDES', 'Organismo de coordinación nacional; web de avisos.', 'NTF 4/2019', 333]
]);
