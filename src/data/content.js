// Contenido de ejemplo para Catálogo, Servicios y Quiénes somos.
// Todo es PLACEHOLDER: modelos, textos, nombres y roles se reemplazan cuando estén definidos.
//
// Especificaciones: también son de ejemplo hasta tener las hojas de datos reales.
//
// Imágenes: guardá el archivo en public/ con la ruta de `img` (por ejemplo public/catalogo/isondu-mini.png)
// y poné src: '/catalogo/isondu-mini.png'. Mientras src sea null se muestra el placeholder con la ruta sugerida.

export const models = [
  {
    "id": "mini",
    "kind": "din1",
    "for": "Hogar y comercios",
    "name": "isOnDu Mini",
    "text": "Para un tablero de casa o local. Lee consumo y tensión y te avisa si se corta la luz.",
    "specs": [
      "1 módulo DIN",
      "Wi‑Fi",
      "Mono o trifásico"
    ],
    "img": "catalogo/isondu-mini.png",
    "src": null,
    "uses": [
      "casa"
    ],
    "purpose": [
      "Ver el consumo de la casa o el local en vivo",
      "Aviso si se corta la luz mientras no estás",
      "Historial para comparar mes a mes"
    ],
    "groups": [
      [
        "Eléctrico",
        [
          [
            "Alimentación",
            "220 V CA"
          ],
          [
            "Medición",
            "Monofásica o trifásica"
          ],
          [
            "Consumo propio",
            "Menos de 2 W"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Conexión",
            "Wi‑Fi 2,4 GHz"
          ],
          [
            "Actualizaciones",
            "A distancia"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "1 módulo DIN"
          ],
          [
            "Dimensiones",
            "18 × 90 × 65 mm"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−10 a 50 °C"
          ]
        ]
      ]
    ],
    "works": [
      "meter"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas"
    ]
  },
  {
    "id": "gateway",
    "kind": "din2",
    "for": "Plantas e industrias",
    "name": "isOnDu Gateway",
    "text": "Lee todos los medidores del tablero por Modbus y manda los datos a la app cada pocos segundos.",
    "specs": [
      "2 módulos DIN",
      "Ethernet y Wi‑Fi",
      "Hasta 32 medidores"
    ],
    "img": "catalogo/isondu-gateway.png",
    "src": null,
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Leer todos los medidores del tablero por Modbus",
      "Mandar los datos a la app cada pocos segundos",
      "Ejecutar las órdenes de maniobra que mandás desde la app"
    ],
    "groups": [
      [
        "Eléctrico",
        [
          [
            "Alimentación",
            "24 V CC o 220 V CA"
          ],
          [
            "Consumo propio",
            "Menos de 4 W"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Puertos",
            "2 × RS‑485 (Modbus RTU), Ethernet"
          ],
          [
            "Conexión a internet",
            "Ethernet o Wi‑Fi"
          ],
          [
            "Medidores por equipo",
            "Hasta 32"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "2 módulos DIN"
          ],
          [
            "Dimensiones",
            "36 × 90 × 65 mm"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−20 a 60 °C"
          ],
          [
            "Protección",
            "IP20 (dentro del tablero)"
          ]
        ]
      ]
    ],
    "works": [
      "io",
      "meter"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Telecontrol"
    ]
  },
  {
    "id": "g4",
    "kind": "din4g",
    "for": "Cooperativas y sitios remotos",
    "name": "isOnDu Gateway 4G",
    "text": "Para donde no llega internet. Se conecta por red celular y sigue andando si se corta la energía.",
    "specs": [
      "4G LTE",
      "Gabinete IP65",
      "Batería de respaldo"
    ],
    "img": "catalogo/isondu-gateway-4g.png",
    "src": null,
    "uses": [
      "coop",
      "planta"
    ],
    "purpose": [
      "Conectar sitios donde no llega internet",
      "Seguir midiendo y avisando si se corta la energía",
      "Vigilar reconectadores y capacitores de toda la red"
    ],
    "groups": [
      [
        "Eléctrico",
        [
          [
            "Alimentación",
            "12–24 V CC o 220 V CA"
          ],
          [
            "Respaldo",
            "Batería interna, hasta 4 h"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Conexión a internet",
            "4G LTE con antena externa"
          ],
          [
            "Puertos",
            "2 × RS‑485, Ethernet"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "Gabinete propio para poste o pared"
          ],
          [
            "Protección",
            "IP65"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−20 a 65 °C"
          ]
        ]
      ]
    ],
    "works": [
      "io",
      "meter"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Monitoreo y alarmas",
      "Telecontrol"
    ]
  },
  {
    "id": "io",
    "kind": "io",
    "for": "Maniobras remotas",
    "name": "isOnDu Módulo E/S",
    "text": "Se suma al Gateway y te deja abrir, cerrar, dar marcha y parada desde la app.",
    "specs": [
      "4 salidas a relé",
      "4 entradas",
      "Se suma al Gateway"
    ],
    "img": "catalogo/isondu-modulo-es.png",
    "src": null,
    "uses": [
      "planta",
      "coop"
    ],
    "purpose": [
      "Abrir y cerrar reconectadores desde la app",
      "Dar marcha y parada a motores",
      "Conectar y desconectar etapas de capacitores"
    ],
    "groups": [
      [
        "Entradas y salidas",
        [
          [
            "Salidas",
            "4 a relé, 5 A"
          ],
          [
            "Entradas",
            "4 digitales"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Conexión",
            "Bus al Gateway"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "2 módulos DIN"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−20 a 60 °C"
          ]
        ]
      ]
    ],
    "works": [
      "gateway",
      "g4"
    ],
    "services": [
      "Telecontrol",
      "Soporte y mantenimiento"
    ]
  },
  {
    "id": "meter",
    "kind": "meter",
    "for": "Tableros sin medidor",
    "name": "Medidor iM3",
    "text": "Para tableros que todavía no tienen un medidor con comunicación. Lo dejamos instalado y leyendo.",
    "specs": [
      "Trifásico",
      "Clase 0,5",
      "Modbus RTU"
    ],
    "img": "catalogo/medidor-im3.png",
    "src": null,
    "uses": [
      "planta",
      "casa",
      "coop"
    ],
    "purpose": [
      "Medir tableros que no tienen medidor con comunicación",
      "Tensión, corriente, potencia y energía por fase",
      "Entregar los datos al Gateway por Modbus"
    ],
    "groups": [
      [
        "Medición",
        [
          [
            "Tipo",
            "Trifásico, 4 hilos"
          ],
          [
            "Precisión",
            "Clase 0,5"
          ],
          [
            "Variables",
            "V, I, kW, kVAr, kWh, factor de potencia"
          ]
        ]
      ],
      [
        "Comunicación",
        [
          [
            "Salida",
            "RS‑485, Modbus RTU"
          ]
        ]
      ],
      [
        "Montaje",
        [
          [
            "Formato",
            "4 módulos DIN"
          ]
        ]
      ],
      [
        "Ambiente",
        [
          [
            "Temperatura de uso",
            "−10 a 55 °C"
          ]
        ]
      ]
    ],
    "works": [
      "gateway",
      "g4",
      "mini"
    ],
    "services": [
      "Instalación y puesta en marcha",
      "Estudios de calidad de energía"
    ]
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
