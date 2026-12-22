// Catálogo isOnDu: gateways Bichiot y accesorios (llave y multimedidor).
// Fuente de la web y de los datasheets PDF (scripts/datasheets.mjs lee este mismo archivo).
// Datos relevados el 16/12/2026 de los equipos reales y sus hojas de datos; los pendientes
// están en diseño/equipos-originales/<equipo>/ficha.md.
//
// cat: 'gateway' | 'accesorio'. name: nombre corto para la web (sin isOnDu). fullName: con la marca, solo para el PDF. code: código técnico, solo chiquito en el PDF.
// Textos para el cliente final: ver claude/lineamientos-textos-equipos.md (sin Modbus, RS-485, PoE ni nombres de chips).
// src: foto realista (fondo transparente) para el slider y la ficha. views: fotos de cada lado.
// model3d: modelo GLB para el visor 3D de la ficha (model3dFront: ángulo en grados en el que se ve el frente). datasheet: PDF en public/ (lo genera scripts/datasheets.mjs).
// Las ilustraciones vectoriales quedan en public/catalogo/ (svg).

export const models = [
  {
    "id": "bichiot-bch",
    "cat": "gateway",
    "kind": "bch",
    "code": "BCH",
    "name": "Bichiot®",
    "fullName": "isOnDu Bichiot®",
    "for": "Empresas e instalaciones grandes",
    "text": "El más completo. Se conecta a lo que ya tenés en tu instalación (medidores, motores, reconectadores, capacitores) y te deja verlo y manejarlo desde la app. Guarda el historial aunque se corte internet.",
    "specs": [
      "Se conecta a tus equipos",
      "Guarda datos sin internet",
      "Cable de red o Wi‑Fi"
    ],
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Se conecta a los equipos que ya tenés: medidores, motores, reconectadores y bancos de capacitores",
      "Te muestra todo en la app y te deja darles marcha, parada o corte desde el celular",
      "Si se corta internet, sigue guardando los datos y los sube cuando vuelve",
      "Se conecta por cable de red, así no depende del Wi‑Fi"
    ],
    "groups": [
      [
        "Qué hace",
        [
          [
            "Se conecta a",
            "Medidores, motores, variadores, arrancadores suaves, reconectadores y bancos de capacitores, de isOnDu o de otras marcas"
          ],
          [
            "Equipos por Bichiot",
            "Hasta 4"
          ],
          [
            "Datos sin internet",
            "Los guarda en el equipo y los sube cuando vuelve la conexión"
          ],
          [
            "Manejo a distancia",
            "Marcha, parada, apertura y cierre desde la app"
          ],
          [
            "Actualizaciones",
            "Se actualiza solo, a distancia"
          ]
        ]
      ],
      [
        "Conexión",
        [
          [
            "A internet",
            "Cable de red (Ethernet) o Wi‑Fi"
          ],
          [
            "Con tus equipos",
            "Puerto de comunicación industrial estándar"
          ],
          [
            "Puerto",
            "USB"
          ]
        ]
      ],
      [
        "Instalación",
        [
          [
            "Dónde va",
            "En el tablero, ocupa lo mismo que 4 térmicas (riel DIN)"
          ],
          [
            "Alimentación",
            "5 V por USB, o por el mismo cable de red"
          ],
          [
            "Tamaño",
            "72 × 90 × 62 mm"
          ]
        ]
      ]
    ],
    "compare": {
      "donde": "Dentro del tablero",
      "internet": "Cable de red o Wi‑Fi",
      "historial": "Sí",
      "pantalla": "No",
      "equipos": "Hasta 4",
      "existentes": "Sí: medidores, motores, reconectadores y capacitores"
    },
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
    "existing": "Motores, variadores, arrancadores suaves, reconectadores, bancos de capacitores y medidores que ya tengas en tu instalación",
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Telecontrol"
    ],
    "img": "equipos/bichiot-bch/foto.webp",
    "src": "/equipos/bichiot-bch/foto.webp",
    "datasheet": "datasheets/bichiot-bch.pdf",
    "views": [
      {
        "label": "Frente",
        "src": "/equipos/bichiot-bch/frente.webp"
      },
      {
        "label": "Lado izquierdo",
        "src": "/equipos/bichiot-bch/izquierda.webp"
      },
      {
        "label": "Dorso",
        "src": "/equipos/bichiot-bch/dorso.webp"
      },
      {
        "label": "Lado derecho",
        "src": "/equipos/bichiot-bch/derecha.webp"
      },
      {
        "label": "Arriba",
        "src": "/equipos/bichiot-bch/arriba.webp"
      }
    ],
    "model3d": "/equipos/bichiot-bch/modelo.glb",
    "model3dFront": 0
  },
  {
    "id": "bichiot-bcp",
    "cat": "gateway",
    "kind": "bcp",
    "code": "BCP",
    "name": "Bichiot Pantalla",
    "fullName": "isOnDu Bichiot Pantalla",
    "for": "Ver y manejar todo desde el tablero",
    "text": "Todo lo del Bichiot, con una pantalla táctil en el tablero: ves el consumo en vivo y das marcha o parada a tus motores y equipos ahí mismo, sin sacar el celular.",
    "specs": [
      "Pantalla táctil",
      "Se conecta a tus equipos",
      "Guarda datos sin internet"
    ],
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Ver el consumo, la potencia y la tensión en vivo, en la pantalla del tablero",
      "Dar marcha y parada a motores, o abrir y cerrar equipos, desde la pantalla o desde la app",
      "Conectarse a lo que ya tenés en la instalación: medidores, motores, reconectadores y capacitores",
      "Seguir guardando los datos aunque se corte internet",
      "Avisarte cuando se activa una alarma o un botón del tablero"
    ],
    "groups": [
      [
        "Pantalla",
        [
          [
            "Tamaño",
            "4,3 pulgadas, táctil, a color"
          ],
          [
            "Qué muestra",
            "Consumo, potencia y tensión en vivo, y botones de marcha y parada"
          ]
        ]
      ],
      [
        "Qué hace",
        [
          [
            "Se conecta a",
            "Medidores, motores, variadores, arrancadores suaves, reconectadores y bancos de capacitores, de isOnDu o de otras marcas"
          ],
          [
            "Datos sin internet",
            "Los guarda en el equipo y los sube cuando vuelve la conexión"
          ],
          [
            "Manejo",
            "Desde la pantalla y desde la app"
          ],
          [
            "Actualizaciones",
            "Se actualiza solo, a distancia"
          ]
        ]
      ],
      [
        "Conexión",
        [
          [
            "A internet",
            "Wi‑Fi"
          ],
          [
            "Con tus equipos",
            "Puertos de comunicación industrial estándar"
          ],
          [
            "Señales del tablero",
            "2 entradas y 2 salidas aisladas, de 5 a 36 V, para alarmas, botones, luces o contactores"
          ],
          [
            "Puerto",
            "USB"
          ]
        ]
      ],
      [
        "Instalación",
        [
          [
            "Dónde va",
            "En el frente del tablero"
          ],
          [
            "Alimentación",
            "Corriente continua del tablero, de 7 a 36 V (sirve la fuente de 12 o 24 V)"
          ],
          [
            "Tamaño",
            "116 × 79 mm de frente"
          ],
          [
            "Temperatura",
            "De 0 a 65 °C"
          ]
        ]
      ]
    ],
    "compare": {
      "donde": "En el frente del tablero",
      "internet": "Wi‑Fi",
      "historial": "Sí",
      "pantalla": "Sí, táctil",
      "equipos": "Hasta 4",
      "existentes": "Sí: medidores, motores, reconectadores y capacitores"
    },
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
    "existing": "Motores, variadores, arrancadores suaves, reconectadores, bancos de capacitores y medidores que ya tengas en tu instalación",
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Telecontrol"
    ],
    "img": "equipos/bichiot-bcp/foto.webp",
    "src": "/equipos/bichiot-bcp/foto.webp",
    "datasheet": "datasheets/bichiot-bcp.pdf",
    "views": [
      {
        "label": "Frente",
        "src": "/equipos/bichiot-bcp/frente.webp"
      },
      {
        "label": "Lado izquierdo",
        "src": "/equipos/bichiot-bcp/izquierda.webp"
      },
      {
        "label": "Dorso",
        "src": "/equipos/bichiot-bcp/dorso.webp"
      },
      {
        "label": "Lado derecho",
        "src": "/equipos/bichiot-bcp/derecha.webp"
      }
    ],
    "model3d": "/equipos/bichiot-bcp/modelo.glb",
    "model3dFront": 0
  },
  {
    "id": "bichiot-brd",
    "cat": "gateway",
    "kind": "brd",
    "code": "BRD",
    "name": "Bichiot Riel DIN",
    "fullName": "isOnDu Bichiot Riel DIN",
    "for": "Casas, comercios y tableros chicos",
    "text": "El más simple y económico. Va en el tablero como una térmica, lee tu medidor (el de isOnDu o el que ya tenés) y te manda el consumo a la app por Wi‑Fi.",
    "specs": [
      "Va en el tablero",
      "Wi‑Fi",
      "El más económico"
    ],
    "uses": [
      "casa",
      "planta"
    ],
    "purpose": [
      "Lee tu medidor y te muestra el consumo en la app",
      "Funciona con el Multimedidor Yvy o con medidores que ya tengas instalados",
      "Junto con la Llave Tendy, cortás y volvés a dar la luz desde el celular",
      "Usa el Wi‑Fi de tu casa o tu local"
    ],
    "groups": [
      [
        "Qué hace",
        [
          [
            "Se conecta a",
            "Medidores y llaves, de isOnDu o compatibles que ya tengas"
          ],
          [
            "Datos sin internet",
            "No los guarda: necesita Wi‑Fi para mandarlos"
          ],
          [
            "Manejo a distancia",
            "Sí, junto con la Llave Tendy"
          ],
          [
            "Actualizaciones",
            "Se actualiza solo, a distancia"
          ]
        ]
      ],
      [
        "Conexión",
        [
          [
            "A internet",
            "Wi‑Fi, con antena externa incluida"
          ],
          [
            "Con tus equipos",
            "Puertos de comunicación industrial estándar, aislados"
          ],
          [
            "Puerto",
            "USB"
          ]
        ]
      ],
      [
        "Instalación",
        [
          [
            "Dónde va",
            "En el tablero, al lado de las térmicas (riel DIN)"
          ],
          [
            "Ancho",
            "Lo mismo que una térmica"
          ],
          [
            "Alimentación",
            "Corriente continua de 7 a 36 V, o 5 V por USB"
          ],
          [
            "Tamaño",
            "91,6 × 23,3 × 58,7 mm"
          ]
        ]
      ],
      [
        "Indicadores",
        [
          [
            "Luces",
            "Encendido y comunicación con tus equipos"
          ]
        ]
      ]
    ],
    "compare": {
      "donde": "En el tablero, como una térmica",
      "internet": "Wi‑Fi",
      "historial": "No",
      "pantalla": "No",
      "equipos": "Medidor y llave",
      "existentes": "Sí: medidores y llaves"
    },
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
    "existing": "Medidores y llaves compatibles que ya tengas en el tablero",
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Telecontrol"
    ],
    "img": "equipos/bichiot-brd/foto.webp",
    "src": "/equipos/bichiot-brd/foto.webp",
    "datasheet": "datasheets/bichiot-brd.pdf",
    "views": [
      {
        "label": "Frente",
        "src": "/equipos/bichiot-brd/frente.webp"
      },
      {
        "label": "Lado izquierdo",
        "src": "/equipos/bichiot-brd/izquierda.webp"
      },
      {
        "label": "Dorso",
        "src": "/equipos/bichiot-brd/dorso.webp"
      },
      {
        "label": "Lado derecho",
        "src": "/equipos/bichiot-brd/derecha.webp"
      }
    ],
    "model3d": "/equipos/bichiot-brd/modelo.glb",
    "model3dFront": 0
  },
  {
    "id": "llave-tendy",
    "cat": "accesorio",
    "kind": "tendy",
    "code": "Tendy",
    "name": "Llave Tendy",
    "fullName": "Llave isOnDu Tendy",
    "for": "Cortar y dar la luz a distancia",
    "text": "Una térmica que también manejás desde la app. Con un Bichiot, cortás y volvés a dar la luz de un circuito desde el celular.",
    "specs": [
      "Corte a distancia",
      "Protege el circuito",
      "Mide el consumo"
    ],
    "uses": [
      "casa",
      "planta",
      "coop"
    ],
    "purpose": [
      "Cortar y volver a dar la luz de un circuito desde la app",
      "Proteger como una térmica común: sobrecargas, cortocircuitos y tensión muy alta o muy baja",
      "Medir la tensión y el consumo de ese circuito"
    ],
    "groups": [
      [
        "Protección",
        [
          [
            "Para",
            "Un circuito monofásico de hasta 16 A"
          ],
          [
            "Protege contra",
            "Sobrecarga, cortocircuito y tensión muy alta o muy baja"
          ],
          [
            "Poder de corte",
            "6 kA"
          ],
          [
            "Norma",
            "IEC 60898‑1"
          ]
        ]
      ],
      [
        "Manejo",
        [
          [
            "Desde la app",
            "Corta y vuelve a dar la luz, a través de un Bichiot"
          ],
          [
            "Vuelve la luz en",
            "Menos de 3 segundos"
          ],
          [
            "A mano",
            "También, con la palanca, como cualquier térmica"
          ]
        ]
      ],
      [
        "Medición",
        [
          [
            "Mide",
            "Tensión, corriente y consumo del circuito"
          ]
        ]
      ],
      [
        "Instalación",
        [
          [
            "Dónde va",
            "En el tablero, en lugar de una térmica (riel DIN)"
          ],
          [
            "Tensión",
            "230 V, 50 Hz"
          ]
        ]
      ]
    ],
    "compare": {
      "donde": "En el tablero, como una térmica",
      "internet": "A través de un Bichiot",
      "historial": "—",
      "pantalla": "No",
      "equipos": "—",
      "existentes": "—"
    },
    "works": [
      "bichiot-brd",
      "bichiot-bch",
      "bichiot-bcp"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Telecontrol"
    ],
    "img": "equipos/llave-tendy/foto.webp",
    "src": "/equipos/llave-tendy/foto.webp",
    "datasheet": "datasheets/llave-tendy.pdf",
    "views": [
      {
        "label": "Frente",
        "src": "/equipos/llave-tendy/frente.webp"
      },
      {
        "label": "Lado izquierdo",
        "src": "/equipos/llave-tendy/izquierda.webp"
      },
      {
        "label": "Dorso",
        "src": "/equipos/llave-tendy/dorso.webp"
      },
      {
        "label": "Lado derecho",
        "src": "/equipos/llave-tendy/derecha.webp"
      }
    ],
    "model3d": "/equipos/llave-tendy/modelo.glb",
    "model3dFront": 0
  },
  {
    "id": "multimedidor-yvy",
    "cat": "accesorio",
    "kind": "yvy",
    "code": "Yvy",
    "name": "Multimedidor Yvy",
    "fullName": "Multimedidor isOnDu Yvy",
    "for": "Medir todo el consumo del tablero",
    "text": "Mide el consumo de toda tu instalación trifásica, fase por fase. Un Bichiot lo lee, guarda los datos y te los muestra en la app.",
    "specs": [
      "Mide fase por fase",
      "Consumo y potencia",
      "Pantalla propia"
    ],
    "uses": [
      "planta",
      "casa",
      "coop"
    ],
    "purpose": [
      "Medir tensión, corriente, potencia y consumo de cada fase",
      "Medir también la energía que generás, por ejemplo con paneles solares",
      "Controlar el factor de potencia para evitar recargos en la factura"
    ],
    "groups": [
      [
        "Medición",
        [
          [
            "Instalación",
            "Trifásica, 4 hilos, conexión directa"
          ],
          [
            "Mide",
            "Tensión, corriente, potencia, consumo y factor de potencia, por fase"
          ],
          [
            "Tensión",
            "3 × 220/380 V a 3 × 240/415 V"
          ],
          [
            "Corriente",
            "Hasta 80 A, sin transformadores de corriente"
          ],
          [
            "Energía generada",
            "Sí, mide en los dos sentidos"
          ],
          [
            "Precisión",
            "Clase 1"
          ],
          [
            "Frecuencia",
            "50/60 Hz"
          ]
        ]
      ],
      [
        "Conexión",
        [
          [
            "Con la app",
            "A través de un Bichiot"
          ]
        ]
      ],
      [
        "Instalación",
        [
          [
            "Dónde va",
            "En el tablero, ocupa lo mismo que 4 térmicas (riel DIN)"
          ],
          [
            "Pantalla",
            "Propia, con botones, para ver los valores en el lugar"
          ],
          [
            "Temperatura",
            "De −25 a 60 °C"
          ]
        ]
      ]
    ],
    "compare": {
      "donde": "En el tablero (4 térmicas de ancho)",
      "internet": "A través de un Bichiot",
      "historial": "—",
      "pantalla": "Sí, propia",
      "equipos": "—",
      "existentes": "—"
    },
    "works": [
      "bichiot-brd",
      "bichiot-bch",
      "bichiot-bcp"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Estudios de calidad de energía"
    ],
    "img": "equipos/multimedidor-yvy/foto.webp",
    "src": "/equipos/multimedidor-yvy/foto.webp",
    "datasheet": "datasheets/multimedidor-yvy.pdf",
    "views": [
      {
        "label": "Frente",
        "src": "/equipos/multimedidor-yvy/frente.webp"
      },
      {
        "label": "Lado izquierdo",
        "src": "/equipos/multimedidor-yvy/izquierda.webp"
      },
      {
        "label": "Dorso",
        "src": "/equipos/multimedidor-yvy/dorso.webp"
      },
      {
        "label": "Lado derecho",
        "src": "/equipos/multimedidor-yvy/derecha.webp"
      }
    ],
    "model3d": "/equipos/multimedidor-yvy/modelo.glb",
    "model3dFront": 0
  }
]

export const services = [
  {
    "icon": "tool",
    "name": "Instalación y puesta en marcha",
    "text": "Vamos a tu tablero, instalamos el equipo y te dejamos la app andando.",
    "items": [
      "Relevamiento previo",
      "Instalación en una visita",
      "Capacitación de uso"
    ],
    "mode": "Por proyecto"
  },
  {
    "icon": "pulse",
    "name": "Monitoreo y alarmas",
    "text": "Tus datos en la app, con historial y avisos cuando algo se sale de lo normal.",
    "items": [
      "App en celular y compu",
      "Avisos por email",
      "Historial y reportes"
    ],
    "mode": "Abono mensual"
  },
  {
    "icon": "switch",
    "name": "Telecontrol",
    "text": "Maniobrás reconectadores, motores y capacitores desde la app, con confirmación.",
    "items": [
      "Órdenes desde la app",
      "Registro de quién y cuándo",
      "Permisos por usuario"
    ],
    "mode": "Abono mensual"
  },
  {
    "icon": "chat",
    "name": "Soporte y mantenimiento",
    "text": "Una persona del equipo te atiende cuando lo necesitás, y el equipo se actualiza solo.",
    "items": [
      "Chat y videollamada",
      "Actualizaciones a distancia",
      "Visitas de mantenimiento"
    ],
    "mode": "Incluido · plan extendido opcional"
  },
  {
    "icon": "chart",
    "name": "Estudios de calidad de energía",
    "text": "Medimos tu instalación y te decimos dónde estás perdiendo plata.",
    "items": [
      "Energía reactiva",
      "Armónicos y desbalances",
      "Informe con recomendaciones"
    ],
    "mode": "Por proyecto"
  },
  {
    "icon": "plug",
    "name": "Integración a medida",
    "text": "Conectamos isOnDu con los sistemas que ya usás en tu empresa.",
    "items": [
      "Los sistemas que ya usás",
      "Conexión con otras apps",
      "Equipos de otras marcas"
    ],
    "mode": "Por proyecto"
  }
]

export const team = [
  {
    "name": "Nombre Apellido",
    "role": "Dirección técnica",
    "img": "equipo/persona-1.jpg",
    "src": null
  },
  {
    "name": "Nombre Apellido",
    "role": "Ingeniería de hardware",
    "img": "equipo/persona-2.jpg",
    "src": null
  },
  {
    "name": "Nombre Apellido",
    "role": "Desarrollo de software",
    "img": "equipo/persona-3.jpg",
    "src": null
  },
  {
    "name": "Nombre Apellido",
    "role": "Instalaciones y campo",
    "img": "equipo/persona-4.jpg",
    "src": null
  },
  {
    "name": "Nombre Apellido",
    "role": "Soporte al cliente",
    "img": "equipo/persona-5.jpg",
    "src": null
  },
  {
    "name": "Nombre Apellido",
    "role": "Diseño de producto",
    "img": "equipo/persona-6.jpg",
    "src": null
  }
]

// Foto grupal: public/equipo/foto-grupal.jpg → groupPhoto = '/equipo/foto-grupal.jpg'
export const groupPhoto = null

export const milestones = [
  {
    "y": "20XX",
    "t": "Hito de ejemplo: cómo y dónde arrancó SF LightBug."
  },
  {
    "y": "20XX",
    "t": "Hito de ejemplo: primera instalación con un cliente."
  },
  {
    "y": "20XX",
    "t": "Hito de ejemplo: nace isOnDu y la app nueva."
  }
]

// Usos para filtrar el catálogo. Coinciden con las secciones de /soluciones.
export const uses = [
  { id: 'casa', label: 'Casas y comercios' },
  { id: 'planta', label: 'Plantas e industrias' },
  { id: 'coop', label: 'Cooperativas eléctricas' },
]
