/* TEMA 9 · Responsabilidad Penal de Menores */
E_(9, {
  intro: 'LORPM (LO 5/2000): actuación policial con menores (detención, derechos, reconocimiento, libros registro, álbumes) y proceso penal de menores (Juez, Fiscal, acusación particular, defensa, instrucción, medidas cautelares).',
  must: [
    'Menor <b>detenido</b>: puesta a disposición en máximo <b>24 horas</b> (mayores: <b>72 horas</b>). Menores de <b>14 años</b> no son responsables penalmente.',
    'Remisión en hechos con mayores y menores: <b>original</b> + mayores → Juez de Instrucción en <b>72 h</b>; <b>copia</b> + menores → Sección de Menores de la Fiscalía en <b>24 h</b>.',
    'Diligencias restrictivas de derechos: se piden a la <b>Sección de Menores de la Fiscalía de la Audiencia Provincial</b> (terrorismo: <b>Audiencia Nacional</b> → Juez Central de Menores). Excepto detención cautelar de propia autoridad.',
    '<b>Reconocimiento fotográfico</b>: ordinario, sin autorización. <b>Rueda</b>: <b>excepcional</b>, con autorización del Fiscal/Juez de Menores. Mayores de <b>16</b> o emancipados: sin autorización del representante.',
    'Duda sobre minoría/mayoría de edad → se actúa como <b>menor</b>. Duda sobre mayor/menor de <b>14</b> → archivo policial y remisión al Fiscal. Extranjero no acompañado: <b>RMENA</b>.',
    'Menor no detenido investigado: <b>letrado obligatorio</b>; solo en <b>delito leve</b> puede renunciar (Consulta 4/2005 FGE).',
    'Libros vía módulo SIGO <b>LIBROS</b> → fichero <b>DILISES</b> (Secretaría de Estado de Seguridad). Libro de menores detenidos: <b>14-18</b>. Libro de menores e incapaces en riesgo: <b>&lt;14</b>.',
    'Álbumes fotográficos: solo menores <b>14-18</b> detenidos por delitos; criterio restrictivo; custodia de Grupos/Equipos especializados.',
    '<b>Juez de Menores</b>: no instruye; resuelve limitativas de derechos, cautelares, secreto, apertura juicio, sentencia. <b>Fiscal</b>: instruye y acusa.',
    'Acusación particular: <b>LO 15/2003</b>; no propone prueba sobre la situación psicológica, educativa, familiar y social del menor.',
    'Diligencias preliminares: verosimilitud, identidad y edad, tipicidad penal → Decreto de archivo o <b>expediente de reforma</b> (se comunica al Juez de Menores).'
  ],
  cuadros: [
    { t: 'Plazos de remisión (4.15)', h: ['Qué se remite', 'Destinatario', 'Plazo'], r: [
      ['Original de diligencias + detenidos mayores', 'Juez de Instrucción (terrorismo: Juez Central de Instrucción AN)', '72 horas'],
      ['Copia + detenidos menores', 'Sección de Menores de la Fiscalía (terrorismo: AN)', '24 horas'] ] },
    { t: 'Libros registro', h: ['Libro', 'Quién'], r: [
      ['Menores detenidos', '14 a 18 años'],
      ['Menores e incapaces en situación de riesgo', 'Menores de 14 años; 16.2 LO 4/2015; investigados no detenidos solo si hay riesgo/desamparo'] ] },
    { t: 'Partes del proceso', h: ['Parte', 'Función'], r: [
      ['Juez de Menores', 'Resoluciones limitativas, cautelares, secreto, juicio, sentencia, controla al Fiscal'],
      ['Ministerio Fiscal', 'Instruye (expediente de reforma) y acusa'],
      ['Acusación particular', 'Ofendidos, padres, herederos o representantes (LO 15/2003)'],
      ['Defensa', 'Abogado desde la incoación; entrevista reservada (art. 17.2)'] ] }
  ],
  tree: [
    { t: 'Actuación policial', c: ['Detención 24 h', 'Información de derechos', 'Reconocimiento', 'Diligencias restrictivas', 'Remisión'] },
    { t: 'Registros', c: ['SIGO LIBROS', 'DILISES', 'Álbumes 14-18'] },
    { t: 'Proceso', c: ['Notitia criminis → Fiscal', 'Diligencias preliminares', 'Expediente de reforma', 'Medidas cautelares'] }
  ],
  claves: ['LORPM', 'Juez de Menores', 'Fiscal de Menores', 'expediente de reforma', 'notitia criminis', 'DILISES', 'LIBROS', 'RMENA', 'acusación particular', 'medidas cautelares']
});
P_(9, [
  ['24 horas', 'Plazo máximo para poner a disposición al menor detenido.', 'LORPM', 312],
  ['72 horas', 'Plazo para remitir original de diligencias y mayores detenidos al Juez de Instrucción.', 'Remisión 4.15', 312],
  ['24 horas', 'Plazo para remitir copia y menores detenidos a la Sección de Menores de la Fiscalía.', 'Remisión 4.15', 312],
  ['14 años', 'Edad mínima de responsabilidad penal del menor (14-18).', 'LORPM', 313],
  ['16 años', 'Mayores de 16 o emancipados: rueda sin autorización del representante.', 'RD 1774/2004 art. 2.10', 311],
  ['25 noviembre 2003', 'LO 15/2003 que modifica la LORPM (acusación particular).', 'LO 15/2003', 315]
]);
A_(9, [
  ['Sección de Menores de la Fiscalía de la Audiencia Provincial', 'Recibe la solicitud de diligencias restrictivas y las diligencias de menores.', 'LORPM', 311],
  ['Sección de Menores de la Fiscalía de la Audiencia Nacional', 'Terrorismo: cursa la petición al Juez Central de Menores.', 'LORPM', 311],
  ['Juez de Menores', 'Resuelve limitativas de derechos, cautelares, sentencia; controla al Fiscal.', 'LORPM', 314],
  ['Ministerio Fiscal', 'Instruye el procedimiento y es parte acusadora.', 'LORPM', 315],
  ['Entidad Pública de protección', 'Recibe al menor abandonado o desvalido.', 'Menores 4.13', 311],
  ['Grupos/Equipos de menores', 'Custodian los álbumes fotográficos de menores detenidos.', 'Menores 4.17', 314],
  ['Secretaría de Estado de Seguridad', 'Titular del fichero DILISES.', 'Menores 4.16', 313]
]);
