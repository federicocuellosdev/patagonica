/* Península Manzano · DATOS DE LA WEB
   Único archivo que cambia después de publicada (precios, estados, contacto).
   estado: disponible | reservado | vendido | a-confirmar   ·   precio: número en USD o null (muestra "Consultar")
   modoBorrador: true muestra las marcas [COMPLETAR]; pasar a false para publicar. */
window.PROYECTO = {
 "slug": "peninsula-manzano",
 "nombre": "Península Manzano",
 "bajada": "Unidades con vista al lago",
 "tipo": "edificio",
 "modoBorrador": false,
 "agente": {
  "nombre": "Guillermo Raffetti",
  "whatsapp": "5492944969700",
  "mail": "guillermo.raffetti@patagonicapropiedades.com.ar"
 },
 "seo": {
  "titulo": "Península Manzano — Unidades con vista al lago en Puerto Manzano | Villa La Angostura",
  "descripcion": "24 unidades en dos módulos en la península de Puerto Manzano, frente al Nahuel Huapi. Entrega inmediata y desde junio 2027."
 },
 "og": "img/hero-aerea.webp",
 "secciones": [
  "hero",
  "proyecto",
  "diferencial",
  "explorador",
  "servicios",
  "galeria",
  "ubicacion",
  "equipo",
  "cierre"
 ],
 "hero": {
  "imagen": "img/hero-aerea.webp",
  "eyebrow": "Puerto Manzano · Villa La Angostura · Neuquén",
  "claim": "El lago, *de frente.*",
  "cta1": "Ver las unidades",
  "cta2": "Consultar disponibilidad"
 },
 "proyecto": {
  "eyebrow": "El proyecto",
  "titulo": "En la península de *Puerto Manzano.*",
  "texto": "Península Manzano son dos módulos de unidades con vista al lago, en un entorno natural excepcional. Pensado para vivir, para volver cada temporada o para alquilar. Las unidades de planta baja tienen acceso independiente y todas incluyen cochera.",
  "cifras": [
   {
    "valor": "24",
    "etiqueta": "unidades funcionales"
   },
   {
    "valor": "2",
    "etiqueta": "módulos"
   },
   {
    "valor": "63 a 209",
    "etiqueta": "m² totales por unidad"
   },
   {
    "valor": "Jun 2027",
    "etiqueta": "entrega del Módulo II"
   }
  ],
  "atributos": [
   {
    "titulo": "Módulo I",
    "texto": "6 unidades de 3 dormitorios, de 203 a 209 m² totales, con balcón, terraza y cochera. Entrega inmediata.",
    "imagen": "img/modulo-i.webp"
   },
   {
    "titulo": "Módulo II",
    "texto": "18 unidades de 63 a 162 m² totales, con terraza y cochera. Entrega a partir de junio 2027.",
    "imagen": "img/galeria-balcones.webp"
   },
   {
    "titulo": "Para vivir o para rentar",
    "texto": "Una escala pensada para segunda residencia o renta turística, a minutos del centro y de Cerro Bayo.",
    "imagen": "img/interior-cocina.webp"
   }
  ]
 },
 "diferencial": {
  "imagen": "img/interior-ventanal.webp",
  "eyebrow": "La vista",
  "titulo": "Cada ambiente, mirando al lago.",
  "texto": "Grandes aberturas hacia el Nahuel Huapi y la cordillera. El paisaje entra a la casa y se queda.",
  "datos": [
   {
    "valor": "Hasta 20,40 m²",
    "etiqueta": "de terraza por unidad"
   },
   {
    "valor": "Cochera",
    "etiqueta": "incluida en todas las unidades"
   }
  ]
 },
 "explorador": {
  "eyebrow": "Disponibilidad",
  "titulo": "Elegí *tu unidad.*",
  "bajada": "Superficies en m², según lista de precios vigente. Tocá cada unidad para ver el detalle.",
  "niveles": [
   {
    "id": "modulo-i",
    "nombre": "Módulo I",
    "nota": "Entrega inmediata · Pago contado en efectivo.",
    "unidades": [
     {
      "id": "uf-i",
      "nombre": "UF I",
      "etiqueta": "1",
      "tipologia": "3 dormitorios",
      "sup": {
       "cubiertos": 142.64,
       "Balcón": 11.31,
       "Terraza": 13.48,
       "Cochera": 41.57
      },
      "total": 209.0,
      "precio": 440000,
      "estado": "disponible"
     },
     {
      "id": "uf-ii",
      "nombre": "UF II",
      "etiqueta": "2",
      "precio": null,
      "estado": "vendido"
     },
     {
      "id": "uf-iii",
      "nombre": "UF III",
      "etiqueta": "3",
      "tipologia": "3 dormitorios",
      "sup": {
       "cubiertos": 142.93,
       "Balcón": 6.66,
       "Terraza": 13.48,
       "Cochera": 40.59
      },
      "total": 203.66,
      "precio": 450000,
      "estado": "disponible"
     },
     {
      "id": "uf-iv",
      "nombre": "UF IV",
      "etiqueta": "4",
      "tipologia": "3 dormitorios",
      "sup": {
       "cubiertos": 142.9,
       "Balcón": 6.66,
       "Terraza": 13.58,
       "Cochera": 40.59
      },
      "total": 203.73,
      "precio": 460000,
      "estado": "disponible"
     },
     {
      "id": "uf-v",
      "nombre": "UF V",
      "etiqueta": "5",
      "tipologia": "3 dormitorios",
      "sup": {
       "cubiertos": 142.94,
       "Balcón": 6.66,
       "Terraza": 13.58,
       "Cochera": 40.59
      },
      "total": 203.77,
      "precio": null,
      "estado": "reservado"
     },
     {
      "id": "uf-vi",
      "nombre": "UF VI",
      "etiqueta": "6",
      "tipologia": "3 dormitorios",
      "sup": {
       "cubiertos": 142.64,
       "Balcón": 11.31,
       "Terraza": 13.58,
       "Cochera": 41.57
      },
      "total": 209.1,
      "precio": null,
      "estado": "reservado"
     }
    ],
    "plano": "img/modulo-i.webp"
   },
   {
    "id": "modulo-ii-pb",
    "nombre": "Módulo II · Planta baja",
    "nota": "Entrega a partir de junio 2027 · Anticipo del 50% y saldo en cuotas fijas en dólares hasta la posesión.",
    "plano": "img/plano-m2-pb.webp",
    "w": 1600,
    "h": 769,
    "unidades": [
     {
      "id": "uf-vii",
      "nombre": "UF VII",
      "etiqueta": "7",
      "tipologia": "Vivienda",
      "sup": {
       "cubiertos": 55.53,
       "Terraza": 20.4,
       "Cochera": 15
      },
      "total": 90.93,
      "precio": 235000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-a.webp",
      "nota": "[VERIFICAR] El plano es la Tipología A del brochure (56,96 m² cubiertos); en la lista esta UF figura con otra superficie.",
      "poligono": "1392,148 1576,148 1576,435 1392,435"
     },
     {
      "id": "uf-viii",
      "nombre": "UF VIII",
      "etiqueta": "8",
      "precio": null,
      "estado": "vendido",
      "poligono": "1200,148 1392,148 1392,435 1200,435"
     },
     {
      "id": "uf-ix",
      "nombre": "UF IX",
      "etiqueta": "9",
      "tipologia": "Vivienda",
      "sup": {
       "cubiertos": 57.66,
       "Terraza": 20.4,
       "Cochera": 15
      },
      "total": 93.06,
      "precio": 245000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-a.webp",
      "nota": "[VERIFICAR] El plano es la Tipología A del brochure (56,96 m² cubiertos); en la lista esta UF figura con otra superficie.",
      "poligono": "1010,148 1200,148 1200,435 1010,435"
     },
     {
      "id": "uf-x",
      "nombre": "UF X",
      "etiqueta": "10",
      "tipologia": "Vivienda",
      "sup": {
       "cubiertos": 57.66,
       "Terraza": 20.4,
       "Cochera": 15
      },
      "total": 93.06,
      "precio": 245000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-a.webp",
      "nota": "[VERIFICAR] El plano es la Tipología A del brochure (56,96 m² cubiertos); en la lista esta UF figura con otra superficie.",
      "poligono": "818,148 1010,148 1010,435 818,435"
     },
     {
      "id": "uf-xi",
      "nombre": "UF XI",
      "etiqueta": "11",
      "tipologia": "Vivienda",
      "sup": {
       "cubiertos": 57.66,
       "Terraza": 20.4,
       "Cochera": 15
      },
      "total": 93.06,
      "precio": 245000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-a.webp",
      "nota": "[VERIFICAR] El plano es la Tipología A del brochure (56,96 m² cubiertos); en la lista esta UF figura con otra superficie.",
      "poligono": "627,148 818,148 818,435 627,435"
     },
     {
      "id": "uf-xii",
      "nombre": "UF XII",
      "etiqueta": "12",
      "precio": null,
      "estado": "vendido",
      "poligono": "298,86 455,150 445,205 392,362 222,302"
     },
     {
      "id": "uf-xiii",
      "nombre": "UF XIII",
      "etiqueta": "13",
      "precio": null,
      "estado": "vendido",
      "poligono": "446,148 627,148 627,435 446,435"
     },
     {
      "id": "uf-xiv",
      "nombre": "UF XIV",
      "etiqueta": "14",
      "precio": null,
      "estado": "vendido",
      "poligono": "118,18 298,86 222,302 28,250"
     }
    ]
   },
   {
    "id": "modulo-ii-p1",
    "nombre": "Módulo II · Primer piso",
    "nota": "Entrega a partir de junio 2027 · Anticipo del 50% y saldo en cuotas fijas en dólares hasta la posesión.",
    "plano": "img/plano-m2-p1.webp",
    "w": 1155,
    "h": 337,
    "unidades": [
     {
      "id": "uf-xv",
      "nombre": "UF XV",
      "etiqueta": "15",
      "precio": null,
      "estado": "vendido",
      "poligono": "955,37 1137,37 1137,322 955,322"
     },
     {
      "id": "uf-xvi",
      "nombre": "UF XVI",
      "etiqueta": "16",
      "precio": null,
      "estado": "vendido",
      "poligono": "14,37 187,37 187,322 14,322"
     },
     {
      "id": "uf-xvii",
      "nombre": "UF XVII",
      "etiqueta": "17",
      "precio": null,
      "estado": "vendido",
      "poligono": "855,37 955,37 955,280 855,280"
     },
     {
      "id": "uf-xviii",
      "nombre": "UF XVIII",
      "etiqueta": "18",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "760,37 855,37 855,280 760,280"
     },
     {
      "id": "uf-xix",
      "nombre": "UF XIX",
      "etiqueta": "19",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "665,37 760,37 760,280 665,280"
     },
     {
      "id": "uf-xx",
      "nombre": "UF XX",
      "etiqueta": "20",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "571,37 665,37 665,280 571,280"
     },
     {
      "id": "uf-xxi",
      "nombre": "UF XXI",
      "etiqueta": "21",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "475,37 571,37 571,280 475,280"
     },
     {
      "id": "uf-xxii",
      "nombre": "UF XXII",
      "etiqueta": "22",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "381,37 475,37 475,280 381,280"
     },
     {
      "id": "uf-xxiii",
      "nombre": "UF XXIII",
      "etiqueta": "23",
      "precio": null,
      "estado": "vendido",
      "poligono": "285,37 381,37 381,280 285,280"
     },
     {
      "id": "uf-xxiv",
      "nombre": "UF XXIV",
      "etiqueta": "24",
      "sup": {
       "cubiertos": 43.96,
       "Terraza": 6.8,
       "Cochera": 15
      },
      "total": 65.76,
      "precio": 175000,
      "estado": "disponible",
      "plano": "img/plano-tipologia-b.webp",
      "nota": "[VERIFICAR] El plano es la Tipología B del brochure (43,25 m² cubiertos); en la lista figura con 43,96 m².",
      "poligono": "187,37 285,37 285,280 187,280"
     }
    ]
   }
  ]
 },
 "servicios": {
  "titulo": "Pensado para *quedarse.*",
  "items": [
   {
    "icono": "vista",
    "titulo": "Vista al lago",
    "texto": "Unidades orientadas al Nahuel Huapi y la cordillera."
   },
   {
    "icono": "pileta",
    "titulo": "Pileta climatizada",
    "texto": "Con vista al lago."
   },
   {
    "icono": "cochera",
    "titulo": "Cochera",
    "texto": "Incluida en todas las unidades."
   },
   {
    "icono": "llave",
    "titulo": "Acceso independiente",
    "texto": "Las unidades de planta baja tienen entrada propia."
   }
  ]
 },
 "galeria": {
  "titulo": "El lago, el bosque *y tu lugar.*",
  "imagenes": [
   {
    "src": "img/modulo-i.webp",
    "alt": "Módulo I · terminado"
   },
   {
    "src": "img/interior-living.webp",
    "alt": "Living con cielorraso de madera"
   },
   {
    "src": "img/interior-cocina.webp",
    "alt": "Cocina con isla y parrilla"
   },
   {
    "src": "img/terraza.webp",
    "alt": "Módulo I · terraza"
   },
   {
    "src": "img/interior-dormitorio.webp",
    "alt": "Dormitorio con salida al balcón"
   },
   {
    "src": "img/interior-altillo.webp",
    "alt": "Altillo bajo techo"
   },
   {
    "src": "img/interior-bano.webp",
    "alt": "Baño"
   },
   {
    "src": "img/aerea-lago-obra.webp",
    "alt": "El desarrollo con el lago y la montaña"
   },
   {
    "src": "img/frente-pileta.webp",
    "alt": "Vista general con la pileta"
   },
   {
    "src": "img/aerea-cenital.webp",
    "alt": "Vista cenital hacia el lago"
   },
   {
    "src": "img/pileta-lago.webp",
    "alt": "Pileta con vista al lago"
   }
  ],
  "aclaracion": "Imágenes ilustrativas, no contractuales."
 },
 "ubicacion": {
  "titulo": "Península de Puerto Manzano, *sobre el Nahuel Huapi.*",
  "texto": "En el corazón de la península de Puerto Manzano, cerca del centro de Villa La Angostura y de Cerro Bayo.",
  "lat": -40.802732,
  "lng": -71.594967,
  "zona": "Península Manzano",
  "rotulo": "Península Manzano · Puerto Manzano",
  "referencias": [
   "centro",
   "cerro-bayo",
   "puerto-manzano",
   "las-balsas",
   "hospital",
   "cumelen"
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
    "tiempo": "8 min"
   },
   {
    "id": "las-balsas",
    "nombre": "Las Balsas",
    "tiempo": "11 min"
   },
   {
    "id": "cerro-bayo",
    "nombre": "Cerro Bayo",
    "tiempo": "14 min"
   },
   {
    "id": "hospital",
    "nombre": "Hospital",
    "tiempo": "16 min"
   },
   {
    "id": "centro",
    "nombre": "Centro de la Villa",
    "tiempo": "17 min"
   },
   {
    "id": "",
    "nombre": "Bariloche · Aeropuerto",
    "tiempo": "59 min"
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
  ],
  "eyebrow": "Comercialización",
  "titulo": "Conocimiento local, *desde 2005.*"
 },
 "cierre": {
  "imagen": "img/aerea-lago-obra.webp",
  "titulo": "Tu lugar frente al Nahuel Huapi.",
  "texto": "Módulo II: anticipo del 50% y saldo en cuotas fijas en dólares hasta la posesión. Coordinamos tu visita al desarrollo sin cargo.",
  "eyebrow": "Visitá el desarrollo"
 },
 "legal": "Precios y disponibilidad según lista vigente, sujetos a modificación sin previo aviso. El mobiliario de los planos es ilustrativo; las medidas son aproximadas y pueden modificarse por razones técnicas."
};
