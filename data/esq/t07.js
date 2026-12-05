/* TEMA 7 · Estafas Informáticas */
E_(7, {
  intro: 'NTF 03/2024 (actualiza la IT 27/2020) sobre estafas en la red: modus operandi (phishing, spear-phishing, BEC, falsas inversiones, e-skimming, pharming, spoofing) y primeras actuaciones.',
  must: [
    '<b>IT 27/2020</b> «sobre estafas en la red», actualizada por la <b>NTF 03/2024</b>. Catalogación de la <b>Secretaría de Estado de Seguridad</b> (SEC).',
    'La <b>PJ genérica</b> es el <b>primer escalón</b> de respuesta. Obligado cumplimiento: Seguridad Ciudadana (<b>Equipos @</b>) y PJ específica (<b>UTPJ, UPJZ, UOPJ</b>).',
    'Apoyo de la <b>UCO</b>: nº de víctimas, cuantía, componente internacional o complejidad técnica.',
    '<b>Phishing</b>: modus operandi <b>más utilizado</b>; envío masivo + ingeniería social. SMS = <b>smshing</b>; llamada = <b>vishing</b>.',
    '<b>Spear-phishing</b>: mensaje a medida para una <b>víctima concreta</b> (alto nivel).',
    '<b>BEC</b>: principal modalidad en <b>términos cuantitativos</b> (sector privado). Subtipos: cambio de cuenta en factura, averiguación de datos (RRHH, OSINT) y <b>fraude del CEO</b>.',
    '<b>Falsas inversiones en criptoactivos</b>: wallet, software de control remoto o transferencia de dinero (esta última = <b>estafa tradicional</b>).',
    '<b>E-skimming</b>: pasarelas de pago (TPV virtuales) comprometidas; comercios <b>pequeños y medianos</b>.',
    '<b>Pharming</b>: manipulación de <b>servidores DNS</b>. <b>Spoofing</b>: suplantación del remitente (email, SMS, Caller ID por <b>VoIP</b>).',
    'Correo electrónico: <b>«Guardar como»</b>, nunca «Reenviar» (cabeceras).',
    'Estafa tradicional <b>art. 248 CP</b> (acto de disposición) vs informática <b>art. 249 CP</b> (manipulación informática).',
    'Cuentas iniciales: <b>mulas económicas</b> vs <b>usurpación del estado civil</b> (evita doble victimización).'
  ],
  cuadros: [
    { t: 'Modus operandi', h: ['Modalidad', 'Rasgo clave'], r: [
      ['Phishing', 'Envío masivo, urgencia, enlace fraudulento, suplantación de entidad'],
      ['Spear-phishing', 'Mensaje individualizado para víctima concreta'],
      ['BEC', 'Suplanta contacto de confianza → transferencia; sin malware ni enlaces'],
      ['Falsas inversiones', 'Altas rentabilidades en poco tiempo; gráficos ficticios'],
      ['E-skimming', 'Pasarela de pago comprometida; cargos indebidos posteriores'],
      ['Pharming', 'Manipulación de DNS; web clonada'],
      ['Spoofing', 'Suplantación de remitente: email, SMS, Caller ID'] ] },
    { t: 'Variantes del phishing', h: ['Medio', 'Nombre'], r: [
      ['Correo electrónico', 'Phishing'], ['SMS', 'Smshing'], ['Llamada telefónica', 'Vishing'] ] },
    { t: 'Estafa tradicional vs informática', h: ['', 'Tradicional (248)', 'Informática (249)'], r: [
      ['Acto de disposición de la víctima', 'Sí (engaño)', 'No'],
      ['Origen del perjuicio', 'Engaño', 'Manipulación informática o artificio semejante'] ] },
    { t: 'Cuentas iniciales', h: ['Tipo', 'Rasgo'], r: [
      ['Mula económica', 'Cuenta a su nombre, sin usurpación; cobra una pequeña parte'],
      ['Usurpación estado civil', 'Cuenta abierta con filiaciones de terceros sin su consentimiento'] ] }
  ],
  tree: [
    { t: 'Normativa', c: ['IT 27/2020', 'NTF 03/2024', 'SEC'] },
    { t: 'Primeras actuaciones', c: ['Recepción denuncia en SIGO', 'Evidencias volátiles', 'Comprobar identidades usurpadas', 'Conclusiones: complejidad, internacional, autores, temporalidad'] },
    { t: 'Evidencias', c: ['Web: captura con URL + guardar página', 'Correo: guardar como', 'SMS: captura + grabar número en SIGO'] }
  ],
  claves: ['phishing', 'smshing', 'vishing', 'spear-phishing', 'BEC', 'fraude del CEO', 'e-skimming', 'pharming', 'spoofing', 'mula económica', 'usurpación del estado civil', 'OTP', 'OSINT']
});
P_(7, [
  ['2020', 'IT 27/2020 de la Jefatura de Policía Judicial «sobre estafas en la red».', 'IT 27/2020', 261],
  ['2024', 'NTF 03/2024 que actualiza la IT 27/2020.', 'NTF 03/2024', 261]
]);
A_(7, [
  ['Secretaría de Estado de Seguridad', 'Establece la catalogación de modalidades (SEC).', 'NTF 03/2024', 261],
  ['Jefatura de Policía Judicial', 'Elaboró la IT 27/2020.', 'IT 27/2020', 261],
  ['Equipos @', 'Primer escalón especializado; ayudan a adquirir evidencias (phishing).', 'NTF 03/2024', 278],
  ['UTPJ', 'Valora el apoyo de la UCO según víctimas, cuantía, internacional, complejidad.', 'NTF 03/2024', 268],
  ['UCO', 'Apoyo en casos complejos.', 'NTF 03/2024', 268],
  ['Policía Judicial genérica', 'Primer escalón de respuesta.', 'NTF 03/2024', 261]
]);
