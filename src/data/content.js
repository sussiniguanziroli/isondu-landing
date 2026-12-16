// Catálogo isOnDu: gateways Bichiot y accesorios (llave y multimedidor).
// Fuente de la web y de los datasheets PDF (scripts/datasheets.mjs lee este mismo archivo).
// Datos relevados el 16/12/2026 de los equipos reales y sus hojas de datos; los pendientes
// están en diseño/equipos-originales/<equipo>/ficha.md.
//
// cat: 'gateway' | 'accesorio'.
// src: foto realista (fondo transparente) para el slider y la ficha. views: fotos de cada lado.
// model3d: modelo GLB para el visor 3D de la ficha (model3dFront: ángulo en grados en el que se ve el frente). datasheet: PDF en public/ (lo genera scripts/datasheets.mjs).
// Las ilustraciones vectoriales quedan en public/catalogo/ (svg).

export const models = [
  {
    "id": "bichiot-bch",
    "cat": "gateway",
    "kind": "bch",
    "code": "BCH",
    "for": "Plantas, industrias e instalaciones grandes",
    "name": "isOnDu Bichiot BCH",
    "text": "El gateway más potente. Lee hasta 4 equipos por Modbus, guarda el historial en una tarjeta microSD y se conecta por cable de red o Wi‑Fi 6.",
    "specs": [
      "Ethernet con PoE",
      "Wi‑Fi 6",
      "Registro en microSD"
    ],
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Leer medidores, llaves y otros equipos por Modbus RTU (hasta 4)",
      "Guardar el historial en microSD aunque se corte internet",
      "Subir los datos a la plataforma isOnDu por Ethernet o Wi‑Fi 6",
      "Ejecutar las órdenes de maniobra que mandás desde la app"
    ],
    "groups": [
      [
        "Procesamiento",
        [
          [
            "Procesador",
            "Doble núcleo RISC‑V, hasta 360 MHz"
          ],
          [
            "Memoria",
            "32 MB PSRAM + 32 MB flash"
          ],
          [
            "Registro de datos",
            "Tarjeta microSD"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Red cableada",
            "Ethernet 10/100 (RJ45) con PoE"
          ],
          [
            "Inalámbrica",
            "Wi‑Fi 6 (2,4 GHz) y Bluetooth 5 LE"
          ],
          [
            "Bus de campo",
            "Modbus RTU (RS‑485)"
          ],
          [
            "Equipos por gateway",
            "Hasta 4"
          ],
          [
            "Actualizaciones",
            "A distancia"
          ]
        ]
      ],
      [
        "Alimentación",
        [
          [
            "Entrada",
            "5 V por USB‑C, o PoE por el cable de red"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "Placa electrónica, para montar dentro de gabinete"
          ],
          [
            "Dimensiones",
            "68 × 55 mm"
          ]
        ]
      ]
    ],
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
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
      }
    ],
    "model3d": "/equipos/bichiot-bch/modelo.glb",
    "model3dFront": 90
  },
  {
    "id": "bichiot-bcp",
    "cat": "gateway",
    "kind": "bcp",
    "code": "BCP",
    "for": "Instalaciones que necesitan operar en el lugar",
    "name": "isOnDu Bichiot BCP",
    "text": "Todo lo del BCH más una pantalla táctil de 4,3\" para ver los datos en tiempo real y dar marcha o parada desde el tablero.",
    "specs": [
      "Pantalla táctil 4,3\"",
      "RS‑485 y CAN",
      "2 entradas · 2 salidas"
    ],
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Ver corriente, potencia y energía en vivo, en el tablero",
      "Operar los equipos desde la pantalla (marcha, parada, maniobras)",
      "Registrar datos y subirlos a la plataforma isOnDu",
      "Leer equipos por Modbus RTU y señales digitales del tablero"
    ],
    "groups": [
      [
        "Pantalla",
        [
          [
            "Tamaño",
            "4,3\" IPS, 800 × 480"
          ],
          [
            "Táctil",
            "Capacitiva, 5 puntos"
          ]
        ]
      ],
      [
        "Entradas y salidas",
        [
          [
            "Entradas digitales",
            "2, aisladas, 5–36 V"
          ],
          [
            "Salidas digitales",
            "2, aisladas, 5–36 V, 450 mA"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Bus de campo",
            "RS‑485 (Modbus RTU) y CAN"
          ],
          [
            "Inalámbrica",
            "Wi‑Fi 2,4 GHz y Bluetooth 5 LE"
          ],
          [
            "Otros",
            "I²C, USB‑C"
          ],
          [
            "Registro de datos",
            "Tarjeta microSD"
          ],
          [
            "Reloj",
            "RTC con batería"
          ]
        ]
      ],
      [
        "Alimentación",
        [
          [
            "Entrada",
            "7–36 V CC por bornera"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "Caja plástica con bornera trasera"
          ],
          [
            "Dimensiones",
            "116 × 79 mm (frente)"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "0 a 65 °C"
          ]
        ]
      ]
    ],
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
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
    "model3dFront": 90
  },
  {
    "id": "bichiot-brd",
    "cat": "gateway",
    "kind": "brd",
    "code": "BRD",
    "for": "Casas, comercios y tableros chicos",
    "name": "isOnDu Bichiot BRD",
    "text": "El gateway más simple y económico. Va en riel DIN, lee los medidores por Modbus y manda los datos a la plataforma por Wi‑Fi.",
    "specs": [
      "Riel DIN",
      "Wi‑Fi",
      "RS‑485 y CAN"
    ],
    "uses": [
      "casa",
      "planta"
    ],
    "purpose": [
      "Leer medidores y llaves por Modbus RTU",
      "Mandar los datos a la plataforma isOnDu por Wi‑Fi",
      "Ejecutar cortes remotos junto con la Llave Tendy"
    ],
    "groups": [
      [
        "Comunicación",
        [
          [
            "Bus de campo",
            "RS‑485 aislado (Modbus RTU) y CAN aislado"
          ],
          [
            "Inalámbrica",
            "Wi‑Fi 2,4 GHz y Bluetooth 5 LE"
          ],
          [
            "Antena",
            "Externa (conector SMA)"
          ],
          [
            "Registro de datos",
            "No (envía en línea)"
          ],
          [
            "Actualizaciones",
            "A distancia"
          ]
        ]
      ],
      [
        "Alimentación",
        [
          [
            "Entrada",
            "7–36 V CC por bornera, o 5 V por USB‑C"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "Gabinete para riel DIN"
          ],
          [
            "Dimensiones",
            "91,6 × 23,3 × 58,7 mm"
          ]
        ]
      ],
      [
        "Indicadores",
        [
          [
            "LEDs",
            "Alimentación, RS‑485 y CAN"
          ]
        ]
      ]
    ],
    "works": [
      "multimedidor-yvy",
      "llave-tendy"
    ],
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
    "model3dFront": 270
  },
  {
    "id": "llave-tendy",
    "cat": "accesorio",
    "kind": "tendy",
    "code": "Tendy",
    "for": "Corte remoto de un circuito",
    "name": "Llave isOnDu Tendy",
    "text": "Llave térmica con comando por Modbus. Junto con un Bichiot, te deja cortar y volver a dar la luz de un circuito desde la app.",
    "specs": [
      "1P+N · C16",
      "Modbus RTU",
      "Mide el circuito"
    ],
    "uses": [
      "casa",
      "planta",
      "coop"
    ],
    "purpose": [
      "Cortar y reponer un circuito desde la app, a través de un Bichiot",
      "Proteger por sobrecarga, cortocircuito y sobre/subtensión",
      "Medir tensión, corriente y energía del circuito"
    ],
    "groups": [
      [
        "Protección",
        [
          [
            "Polos",
            "1P+N"
          ],
          [
            "Corriente nominal",
            "16 A, curva C"
          ],
          [
            "Poder de corte",
            "6 kA"
          ],
          [
            "Protecciones",
            "Sobrecarga, cortocircuito, sobretensión y subtensión"
          ],
          [
            "Norma",
            "IEC/EN 60898‑1"
          ]
        ]
      ],
      [
        "Eléctrico",
        [
          [
            "Tensión",
            "230 V CA, 50 Hz"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Bus",
            "RS‑485, Modbus RTU"
          ],
          [
            "Maniobra",
            "Apertura y cierre remotos, cierre en ≤ 3 s"
          ],
          [
            "Modos",
            "Automático (remoto) y manual"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "Riel DIN"
          ]
        ]
      ]
    ],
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
    "model3dFront": 270
  },
  {
    "id": "multimedidor-yvy",
    "cat": "accesorio",
    "kind": "yvy",
    "code": "Yvy",
    "for": "Medición trifásica del tablero",
    "name": "Multimedidor isOnDu Yvy",
    "text": "Medidor trifásico de energía con salida Modbus. Un Bichiot lo lee, guarda los datos y los sube a la plataforma.",
    "specs": [
      "Trifásico 4 hilos",
      "Hasta 80 A directo",
      "Modbus RTU"
    ],
    "uses": [
      "planta",
      "casa",
      "coop"
    ],
    "purpose": [
      "Medir tensión, corriente, potencia y energía por fase",
      "Energía activa y reactiva, en los dos sentidos",
      "Entregar los datos a un Bichiot por Modbus RTU"
    ],
    "groups": [
      [
        "Medición",
        [
          [
            "Tipo",
            "Trifásico, 4 hilos, conexión directa"
          ],
          [
            "Tensión",
            "3 × 220/380 V … 3 × 240/415 V"
          ],
          [
            "Corriente",
            "0,25–5 (80) A"
          ],
          [
            "Frecuencia",
            "50/60 Hz"
          ],
          [
            "Precisión",
            "Clase B (EN 50470‑3), activa clase 1"
          ],
          [
            "Variables",
            "V, I, kW, kVAr, factor de potencia, kWh, kVArh"
          ],
          [
            "Constante",
            "400 imp/kWh"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Salida",
            "RS‑485, Modbus RTU"
          ],
          [
            "Velocidad",
            "9600 bps (configurable)"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "4 módulos DIN, riel de 35 mm"
          ],
          [
            "Pantalla",
            "LCD con botones de navegación"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−25 a 60 °C"
          ]
        ]
      ]
    ],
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
    "model3dFront": 90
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
      "SCADA y sistemas propios",
      "Acceso por API",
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
