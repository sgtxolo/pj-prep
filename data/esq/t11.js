/* TEMA 11 · Recogida de Indicios Digitales */
E_(11, {
  intro: 'Procedimiento de recogida y preservación de indicios digitales: equipos apagados/encendidos, red, discos, móviles (Faraday, modo avión), CCTV, audio y empaquetado.',
  must: [
    'Indicio digital: información relevante, <b>procesada o transmitida</b> por sistemas de información y <b>almacenada en formato digital</b>.',
    'Laboratorio: con carácter general el <b>Departamento de Ingeniería del SECRIM</b>.',
    '<b>Apagado</b>: comprobar que está apagado, <b>NO encender</b>, retirar cables de red (<b>Wake on LAN</b>), retirar batería (portátil) o proteger botón.',
    '<b>Encendido sin red</b>: foto/vídeo de pantalla, no tocar teclado/ratón; si cifrado/RAID, adquirir <b>RAM</b> y volúmenes; apagar <b>cortando corriente</b> (no apagado ordenado).',
    '<b>Encendido con red</b>: determinar criticidad, <b>aislar de la red</b>, localizar router/switch, valorar RAM, nube y unidades mapeadas.',
    '<b>Disco duro / extraíbles</b>: desconectar de red/USB/Firewire/Thunderbolt; etiquetar sin tapar identificadores; recoger grabador y software de backups.',
    '<b>Móviles</b>: IMEI, ICCID, PIN/PUK; apagado → <b>no encender</b>; encendido sin clave → evitar apagado y cargar; sin posibilidad → <b>Faraday</b>; <b>modo avión</b>; <b>Encrochat</b>: no introducir PIN.',
    '<b>CCTV/VRS</b>: secuencias en <b>formato propietario</b>, verificar desviación horaria, periodicidad de sobreescritura.',
    '<b>Mejora, cotejo y autenticación</b>: siempre <b>originales</b>, sin edición ni recodificación. Cotejo: transcripción, locutor 1/2, manifestación; tomas indubitadas deben ser consideradas así por la <b>autoridad judicial</b> si es pericial.',
    'Embalaje: enfriar, evitar calor/humedad, proteger botón, <b>Faraday</b>/aluminio/antiestática, bolsa precintada; archivos por correo con <b>contraseña</b>.',
    '<b>Auto habilitante</b> para grabaciones indubitadas con el dispositivo y acceso/extracción por el SECRIM.'
  ],
  cuadros: [
    { t: 'Estado del equipo', h: ['Situación', 'Acción clave'], r: [
      ['Apagado', 'No encender; retirar red y batería; etiquetar'],
      ['Encendido sin red', 'Fotografiar pantalla; asesoramiento; apagar cortando corriente'],
      ['Encendido con red', 'Aislar de la red; criticidad; log del router'],
      ['Móvil apagado', 'No encender'],
      ['Móvil encendido, clave conocida', 'Apagar (salvo acceso inmediato)'],
      ['Móvil encendido, clave desconocida', 'Evitar apagado, cargar; modo avión/Faraday'] ] },
    { t: 'Identificadores de móviles', h: ['Sigla', 'Qué es'], r: [
      ['IMEI', 'Identificador del terminal (parte posterior)'],
      ['ICCID', 'Numeración única de la SIM asociada a operadora'],
      ['PIN/PUK', 'Claves de la tarjeta SIM'] ] },
    { t: 'Envío al SECRIM', h: ['Estudio', 'Se remite'], r: [
      ['Mejora', 'Originales, marca/modelo del dispositivo, contacto'],
      ['Cotejo de voces', 'Originales + transcripción + manifestación + indubitadas'],
      ['Autenticación', 'Además, dispositivo y accesorios'] ] }
  ],
  tree: [
    { t: 'Ordenador', c: ['Apagado', 'Encendido sin red', 'Encendido con red'] },
    { t: 'Almacenamiento', c: ['Discos', 'Extraíbles', 'Componentes'] },
    { t: 'Móviles', c: ['IMEI/ICCID', 'PIN/PUK', 'Faraday / modo avión', 'Encrochat'] },
    { t: 'Audio/vídeo', c: ['CCTV/VRS', 'Mejora', 'Cotejo de voces', 'Autenticación'] },
    { t: 'Remisión', c: ['Empaquetado', 'Bolsa Faraday', 'Auto habilitante'] }
  ],
  claves: ['indicio digital', 'Wake on LAN', 'memoria RAM', 'bolsa de Faraday', 'modo avión', 'IMEI', 'ICCID', 'Encrochat', 'CCTV', 'originales', 'toma indubitada', 'Auto habilitante']
});
P_(11, [
  ['Varios días', 'Algunos móviles tienen software que elimina los datos tras varios días: no demorar su aseguramiento.', 'Procedimiento', 346]
]);
A_(11, [
  ['Departamento de Ingeniería del SECRIM', 'Laboratorio general para análisis de indicios digitales, mejora, cotejo y autenticación.', 'Procedimiento', 341],
  ['EDITE', 'Personal con formación específica para examen preliminar de equipos.', 'Procedimiento', 342],
  ['Autoridad judicial', 'Considera expresamente como indubitadas las tomas de voz; Auto habilitante para grabaciones y extracción.', 'Procedimiento', 349],
  ['Administrador del sistema', 'Se valora su asesoramiento, pero podría estar involucrado.', 'Procedimiento', 342]
]);
