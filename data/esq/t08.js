/* TEMA 8 · Trata de Seres Humanos */
E_(8, {
  intro: 'Art. 177 bis CP (tipo básico, agravados, persona jurídica) y NTF 25/2016 sobre actuaciones de la Guardia Civil y colaboración con entidades especializadas (Interlocutor Social).',
  must: [
    '<b>Art. 177 bis.1 CP</b>: prisión de <b>5 a 8 años</b>. Bien jurídico: <b>dignidad y libertad</b>. Título <b>VII bis</b>.',
    'Verbos: <b>captar, transportar, trasladar, acoger, recibir</b>. Sujeto pasivo <b>nacional o extranjero</b> (≠ 318 bis).',
    'Medios: violencia, intimidación, engaño, abuso de superioridad/necesidad/vulnerabilidad, pagos. <b>Menores: sin medios</b>. Consentimiento <b>irrelevante</b>.',
    'Finalidades: trabajo/servicios forzados, explotación sexual, actividades delictivas, <b>órganos</b>, <b>matrimonios forzados</b>.',
    '<b>LO 8/2021</b> (4 jun; en vigor <b>25 jun 2021</b>): menores → inhabilitación especial de <b>6 a 20 años</b> superior a la prisión.',
    'TS 31-5-2016: <b>tantos delitos como víctimas</b> (concurso real).',
    'Agravados: peligro vida/integridad, vulnerabilidad (4); autoridad/funcionario + inhabilitación absoluta <b>6–12 años</b> (5); organización (6); jefes (mitad superior).',
    'Persona jurídica: multa <b>triple a quíntuple</b> del beneficio; suspensión/clausura ≤ <b>5 años</b>; prohibición temporal y subvenciones ≤ <b>15 años</b>.',
    '<b>NTF 25/2016</b> (25-jul-2016) desarrolla la <b>Instrucción 6/2016</b> de la Secretaría de Estado de Seguridad.',
    '<b>Interlocutor Social nacional</b>: Jefe del Grupo de Personas del Dpto. Análisis Criminal de la UTPJ. <b>Territorial</b>: Jefe del Área de Delitos contra las Personas de la UOPJ.',
    'Identificación de víctimas: <b>exclusivamente</b> personal con formación específica; las entidades colaboran en la <b>entrevista</b>. Registro en <b>SINVES</b>.'
  ],
  cuadros: [
    { t: 'Interlocutor Social', h: ['', 'Nacional', 'Territorial'], r: [
      ['Recae en', 'Jefe Grupo de Personas, Dpto. Análisis Criminal UTPJ (JPJ)', 'Jefe Área Delitos contra las Personas, UOPJ'],
      ['Contacto', 'Entidades a nivel nacional', 'Entidades en su demarcación'],
      ['Guía de recursos', 'La solicita a Delegación de Gobierno contra la Violencia de Género', 'La complementa con Subdelegaciones'] ] },
    { t: 'Agravantes 177 bis', h: ['Apartado', 'Circunstancia'], r: [
      ['4', 'Peligro vida/integridad · víctima vulnerable o menor'],
      ['5', 'Autoridad, agente o funcionario → inhabilitación absoluta 6-12 años'],
      ['6', 'Organización > 2 personas → inhabilitación especial'],
      ['7', 'Persona jurídica → multa 3-5 × beneficio'] ] },
    { t: 'Penas persona jurídica (33.7)', h: ['Pena', 'Plazo máximo'], r: [
      ['Suspensión de actividades', '5 años'], ['Clausura de locales', '5 años'], ['Prohibición de actividades', '15 años (si temporal)'],
      ['Inhabilitación subvenciones/contratar', '15 años'], ['Intervención judicial', '5 años'], ['Disolución', 'Definitiva'] ] }
  ],
  tree: [
    { t: 'Art. 177 bis CP', c: ['Tipo básico 5-8 años', 'Agravados (4, 5, 6)', 'Persona jurídica (7)'] },
    { t: 'NTF 25/2016', c: ['Coordinación: JPJ', 'Interlocutor nacional y territorial', 'Protocolos por Comandancia (UOPJ)', 'Identificación de víctimas', 'Información de derechos (59 bis LO 4/2000)'] }
  ],
  claves: ['trata', 'captar', 'vulnerabilidad', 'consentimiento irrelevante', 'concurso real', 'Interlocutor Social', 'entidades especializadas', 'SINVES', 'período de reflexión', 'Instrucción 6/2016']
});
P_(8, [
  ['5 a 8 años', 'Pena de prisión del tipo básico de trata.', 'Art. 177 bis.1 CP', 282],
  ['6 a 20 años', 'Inhabilitación especial superior a la prisión si la víctima es menor.', 'LO 8/2021', 282],
  ['6 a 12 años', 'Inhabilitación absoluta si el autor es autoridad, agente o funcionario.', 'Art. 177 bis.5', 284],
  ['5 años', 'Máximo de suspensión, clausura e intervención judicial de la persona jurídica.', 'Art. 33.7 CP', 285],
  ['15 años', 'Máximo de prohibición temporal e inhabilitación para subvenciones.', 'Art. 33.7 CP', 285],
  ['25 julio 2016', 'Fecha de la NTF 25/2016.', 'NTF 25/2016', 286],
  ['25 junio 2021', 'Entrada en vigor de la LO 8/2021.', 'LO 8/2021', 282]
]);
A_(8, [
  ['Jefatura de Policía Judicial', 'Coordinación general con las entidades especializadas.', 'NTF 25/2016', 289],
  ['Interlocutor Social nacional', 'Punto de contacto nacional con entidades; coordina a los territoriales.', 'NTF 25/2016', 289],
  ['Interlocutor Social territorial', 'Jefe del Área de Delitos contra las Personas de la UOPJ.', 'NTF 25/2016', 290],
  ['UOPJ', 'Asume la coordinación general y recibe las detecciones de víctimas.', 'NTF 25/2016', 291],
  ['Secretaría de Estado de Seguridad', 'Dictó la Instrucción 6/2016.', 'Instrucción 6/2016', 287],
  ['Delegación del Gobierno para la Violencia de Género', 'Facilita la Guía de Recursos.', 'NTF 25/2016', 290],
  ['Fiscal Delegado de Extranjería', 'Recibe aviso si la víctima puede abandonar el recurso o está en riesgo.', 'NTF 25/2016', 294]
]);
