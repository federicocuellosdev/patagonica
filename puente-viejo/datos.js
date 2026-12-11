/* Puente Viejo · DATOS DE LA WEB
   Único archivo que cambia después de publicada (precios, estados, contacto).
   estado: disponible | reservado | vendido | a-confirmar   ·   precio: número en USD o null (muestra "Consultar")
   modoBorrador: true muestra las marcas [COMPLETAR]; pasar a false para publicar. */
window.PROYECTO = {
 "slug": "puente-viejo",
 "nombre": "Puente Viejo",
 "bajada": "Cabañas · Puerto Manzano",
 "tipo": "complejo",
 "modoBorrador": false,
 "agente": {
  "nombre": "Guillermo Raffetti · +54 9 2944 96-9700",
  "whatsapp": "5492944969700",
  "mail": "guillermo.raffetti@patagonicapropiedades.com.ar"
 },
 "seo": {
  "titulo": "Puente Viejo — Cabañas sobre el Río Bonito en Puerto Manzano | Villa La Angostura",
  "descripcion": "Tres cabañas de piedra y madera a la venta en Puerto Manzano, con pileta climatizada, spa y parque sobre el Río Bonito. Listas para escriturar."
 },
 "secciones": [
  "hero",
  "proyecto",
  "diferencial",
  "explorador",
  "servicios",
  "galeria",
  "ubicacion",
  "cierre"
 ],
 "hero": {
  "imagen": "img/aerea-cabanas.webp",
  "eyebrow": "Puerto Manzano · Villa La Angostura · Neuquén",
  "claim": "A orillas del *Río Bonito.*",
  "cta1": "Ver las cabañas",
  "cta2": "Consultar"
 },
 "proyecto": {
  "eyebrow": "El complejo",
  "titulo": "Piedra, madera y bosque, *a orillas del río.*",
  "texto": "Puente Viejo es un complejo de seis cabañas en Puerto Manzano, sobre la costa del Río Bonito y a metros de la Ruta 40. Casas de dos niveles con piedra bocha, madera de ciprés, aberturas de lenga con DVH, pisos de madera maciza y hogar a leña, rodeadas de parque y bosque nativo. Hoy hay tres cabañas a la venta, en propiedad horizontal y listas para escriturar: para vivir, para la temporada o para sumar a la renta turística.",
  "cifras": [
   {
    "valor": "3",
    "etiqueta": "cabañas a la venta"
   },
   {
    "valor": "107 a 158",
    "etiqueta": "m² cubiertos"
   },
   {
    "valor": "1,4 ha",
    "etiqueta": "de terreno con bosque nativo"
   },
   {
    "valor": "PH",
    "etiqueta": "listas para escriturar"
   }
  ],
  "atributos": [
   {
    "titulo": "Hechas como antes",
    "texto": "Piedra bocha, vigas a la vista, carpintería de lenga y hogar a leña en cada cabaña.",
    "imagen": "img/c3-comedor.webp"
   },
   {
    "titulo": "Amenities compartidos",
    "texto": "Pileta climatizada in-out, spa con sauna y gimnasio, a pasos de cada unidad.",
    "imagen": "img/pileta-climatizada.webp"
   },
   {
    "titulo": "Para vivir o para rentar",
    "texto": "Cabañas equipadas, con trayectoria en renta turística y la administración de alquileres resuelta.",
    "imagen": "img/c3-dormitorio.webp"
   }
  ]
 },
 "diferencial": {
  "imagen": "img/jardin-cabanas.webp",
  "eyebrow": "El parque",
  "titulo": "Un jardín *premiado.*",
  "texto": "Elegido en varias ocasiones como el mejor jardín de Puerto Manzano. Senderos, muros de piedra y bosque nativo que bajan hasta la costa del Río Bonito.",
  "datos": [
   {
    "valor": "11.756 m²",
    "etiqueta": "de parque común"
   },
   {
    "valor": "6",
    "etiqueta": "cabañas en todo el complejo"
   }
  ]
 },
 "explorador": {
  "eyebrow": "Disponibilidad",
  "titulo": "Elegí *tu cabaña.*",
  "bajada": "Seis cabañas en el complejo: tres vendidas y tres a la venta. Tocá cada una para ver superficies y precio.",
  "aclaracion": "Superficies según el plano de mensura y subdivisión en propiedad horizontal. Los descubiertos corresponden al patio propio de cada unidad.",
  "niveles": [
   {
    "id": "implantacion",
    "nombre": "Vista aérea",
    "plano": "img/aerea-explorador.webp",
    "w": 1600,
    "h": 1067,
    "nota": "Arriba a la izquierda, la costa del Río Bonito. Abajo a la izquierda, pileta, spa y gimnasio.",
    "unidades": [
     {
      "id": "cabana-1",
      "nombre": "Cabaña 1",
      "etiqueta": "1",
      "datos": {
       "Unidad funcional": "UF 3"
      },
      "precio": null,
      "estado": "vendido",
      "poligono": "910,198 978,198 978,238 992,240 992,292 978,300 980,362 908,365 905,292 886,288 886,238 910,234"
     },
     {
      "id": "cabana-2",
      "nombre": "Cabaña 2",
      "etiqueta": "2",
      "tipologia": "2 dormitorios · 2 baños",
      "sup": {
       "cubiertos": 111.61,
       "semicubiertos": 28.72,
       "descubiertos": 129.68
      },
      "total": 270.01,
      "datos": {
       "Unidad funcional": "UF 4",
       "Niveles": "Subsuelo y planta baja"
      },
      "precio": 360000,
      "estado": "disponible",
      "poligono": "1135,165 1160,115 1200,100 1215,95 1240,115 1238,190 1200,205 1185,280 1160,285 1120,280"
     },
     {
      "id": "cabana-3",
      "nombre": "Cabaña 3",
      "etiqueta": "3",
      "tipologia": "2 dormitorios · 2 baños",
      "sup": {
       "cubiertos": 106.65,
       "semicubiertos": 26.67,
       "descubiertos": 88.43
      },
      "total": 221.75,
      "datos": {
       "Unidad funcional": "UF 10",
       "Niveles": "Planta baja y planta alta"
      },
      "precio": 310000,
      "estado": "disponible",
      "poligono": "1240,717 1318,712 1322,760 1335,790 1340,855 1280,875 1260,860 1255,820 1245,790"
     },
     {
      "id": "cabana-4",
      "nombre": "Cabaña 4",
      "etiqueta": "4",
      "datos": {
       "Unidad funcional": "UF 7"
      },
      "precio": null,
      "estado": "vendido",
      "poligono": "1008,668 1062,680 1058,740 1048,795 1030,822 988,818 965,800 970,745 990,728"
     },
     {
      "id": "cabana-5",
      "nombre": "Cabaña 5",
      "etiqueta": "5",
      "tipologia": "3 dormitorios · 3 baños",
      "sup": {
       "cubiertos": 158.27,
       "semicubiertos": 24.4,
       "descubiertos": 112.26
      },
      "total": 294.93,
      "datos": {
       "Unidad funcional": "UF 2",
       "Niveles": "Subsuelo y planta baja"
      },
      "precio": 450000,
      "estado": "disponible",
      "poligono": "690,390 745,370 795,400 792,465 760,470 730,510 705,520 667,505 680,445"
     },
     {
      "id": "cabana-6",
      "nombre": "Cabaña 6",
      "etiqueta": "6",
      "datos": {
       "Unidad funcional": "UF 1"
      },
      "precio": null,
      "estado": "vendido",
      "poligono": "440,595 490,590 495,580 540,580 540,600 595,605 600,665 570,675 510,665 505,690 470,690 455,660 440,640"
     }
    ]
   }
  ]
 },
 "servicios": {
  "titulo": "Pensado para *quedarse.*",
  "items": [
   {
    "icono": "pileta",
    "titulo": "Pileta climatizada in-out",
    "texto": "Cubierta y conectada con la pileta exterior, para usar todo el año."
   },
   {
    "icono": "spa",
    "titulo": "Spa",
    "texto": "Sauna, ducha de hidromasaje y sala de masajes."
   },
   {
    "icono": "gimnasio",
    "titulo": "Gimnasio",
    "texto": "Equipado, con ventanales al parque."
   },
   {
    "icono": "bosque",
    "titulo": "Parque y bosque nativo",
    "texto": "Más de una hectárea de áreas comunes junto al río."
   },
   {
    "icono": "agua",
    "titulo": "Río Bonito",
    "texto": "El complejo linda con la costa del río."
   },
   {
    "icono": "llave",
    "titulo": "Renta en marcha",
    "texto": "Administración de alquileres turísticos resuelta."
   }
  ]
 },
 "galeria": {
  "titulo": "El bosque, el río *y tu cabaña.*",
  "imagenes": [
   {
    "src": "img/aerea-montana.webp",
    "alt": "El complejo al pie de la montaña"
   },
   {
    "src": "img/pileta-exterior.webp",
    "alt": "Pileta exterior"
   },
   {
    "src": "img/c2-living.webp",
    "alt": "Living con hogar a leña"
   },
   {
    "src": "img/c3-cocina.webp",
    "alt": "Cocina"
   },
   {
    "src": "img/c3-dormitorio-2.webp",
    "alt": "Dormitorio en planta alta"
   },
   {
    "src": "img/spa-sauna.webp",
    "alt": "Spa con sauna"
   },
   {
    "src": "img/gimnasio-pileta.webp",
    "alt": "Gimnasio con vista a la pileta"
   },
   {
    "src": "img/c3-bano.webp",
    "alt": "Baño con hidromasaje"
   },
   {
    "src": "img/aerea-cenital.webp",
    "alt": "Vista aérea del complejo"
   }
  ],
  "aclaracion": "Fotos del complejo."
 },
 "ubicacion": {
  "titulo": "Puerto Manzano, *sobre el Río Bonito.*",
  "texto": "Sobre calle Zorzal, en el faldeo de Puerto Manzano, a metros de la Ruta 40. Cerca del lago, del Cerro Bayo y del centro de la Villa.",
  "lat": -40.788185,
  "lng": -71.59687,
  "zona": "Puerto Manzano",
  "rotulo": "Cabañas · Puerto Manzano",
  "referencias": [
   "centro",
   "puerto-manzano",
   "cerro-bayo",
   "cumelen",
   "las-balsas",
   "bahia-mansa"
  ],
  "tiempos": [
   {
    "id": "puerto-manzano",
    "nombre": "Puerto Manzano",
    "tiempo": "4 min"
   },
   {
    "id": "cumelen",
    "nombre": "Cumelén",
    "tiempo": "6 min"
   },
   {
    "id": "las-balsas",
    "nombre": "Las Balsas",
    "tiempo": "9 min"
   },
   {
    "id": "cerro-bayo",
    "nombre": "Cerro Bayo",
    "tiempo": "11 min"
   },
   {
    "id": "centro",
    "nombre": "Centro de la Villa",
    "tiempo": "14 min"
   },
   {
    "id": "bahia-mansa",
    "nombre": "Bosque de Arrayanes",
    "tiempo": "14 min"
   },
   {
    "id": "",
    "nombre": "Bariloche · Aeropuerto",
    "tiempo": "1 h"
   }
  ]
 },
 "equipo": {
  "roles": [
   {
    "rol": "Comercializa",
    "nombre": "Patagónica Propiedades",
    "logo": "img/patagonica-color.png"
   }
  ]
 },
 "cierre": {
  "imagen": "img/aerea-lago.webp",
  "titulo": "Tu cabaña *en Puerto Manzano.*",
  "texto": "Precios, condiciones y visitas, directo con nuestro equipo.",
  "eyebrow": "Puente Viejo"
 },
 "legal": "Superficies según plano de mensura particular y subdivisión para afectar a propiedad horizontal. Precios en dólares estadounidenses, sujetos a disponibilidad. Las imágenes del parque y los amenities corresponden a las áreas comunes del complejo."
};
