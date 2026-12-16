/* Bahía Arrayanes · DATOS DE LA WEB
   Único archivo que cambia después de publicada (precios, estados, contacto).
   estado: disponible | reservado | vendido | a-confirmar   ·   precio: número en USD o null (muestra "Consultar")
   modoBorrador: true muestra las marcas [COMPLETAR]; pasar a false para publicar. */
window.PROYECTO = {
 "slug": "bahia-arrayanes",
 "nombre": "Bahía Arrayanes",
 "bajada": "Departamentos · Villa La Angostura",
 "tipo": "edificio",
 "modoBorrador": false,
 "agente": {
  "nombre": "Dominica Guerrero · +54 9 2944 51-1657",
  "whatsapp": "5492944511657",
  "mail": "dominica.guerrero@patagonicapropiedades.com.ar"
 },
 "seo": {
  "titulo": "Bahía Arrayanes · Departamentos en Villa La Angostura",
  "descripcion": "Doce departamentos de 2 y 3 ambientes en Villa La Angostura, entre el bosque y el lago. Comercializa Patagónica Propiedades."
 },
 "og": "img/hero-drone-lago.webp",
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
  "imagen": "img/hero-drone-lago.webp",
  "eyebrow": "En obra · Zona Puerto",
  "claim": "Doce departamentos entre el *bosque* y el lago.",
  "cta1": "Ver las unidades",
  "cta2": "Consultar disponibilidad"
 },
 "proyecto": {
  "eyebrow": "El proyecto",
  "titulo": "Piedra, madera y luz. *Villa La Angostura todo el año.*",
  "texto": "Bahía Arrayanes es un edificio de tres plantas con doce departamentos de dos y tres ambientes, pensado para vivir la Villa o tenerla siempre a mano. Fachadas de piedra y madera, balcones con parrilla propia en cada unidad y ventanales en esquina que meten el bosque adentro.",
  "cifras": [
   {
    "valor": "12",
    "etiqueta": "departamentos"
   },
   {
    "valor": "3",
    "etiqueta": "plantas"
   },
   {
    "valor": "2 y 3",
    "etiqueta": "ambientes"
   },
   {
    "valor": "62 a 99 m²",
    "etiqueta": "cubiertos"
   },
   {
    "valor": "Dic 2027",
    "etiqueta": "entrega estimada"
   }
  ],
  "atributos": [
   {
    "titulo": "Materiales nobles",
    "texto": "Piedra, madera y hormigón visto: una arquitectura que conversa con el paisaje.",
    "imagen": "img/piedra-madera.webp"
   },
   {
    "titulo": "Balcones para usar",
    "texto": "Expansiones amplias para el café de la mañana o la sobremesa de verano.",
    "imagen": "img/balcones.webp"
   },
   {
    "titulo": "Interiores luminosos",
    "texto": "Living, comedor y cocina integrados, con ventanales hacia el bosque.",
    "imagen": "img/interior-living.webp"
   }
  ]
 },
 "diferencial": {
  "imagen": "img/cafe-exterior.webp",
  "alt": "Render de la cafetería y restaurante del complejo",
  "eyebrow": "Cafetería y restaurante",
  "titulo": "Un café en el complejo, *abierto a todo el público.*",
  "texto": "Bahía Arrayanes suma una cafetería y restaurante en la parte baja del predio, abierta a vecinos y visitantes. Salón vidriado hacia el bosque, barra, hogar y deck exterior. Renders ilustrativos."
 },
 "explorador": {
  "eyebrow": "Unidades",
  "titulo": "Elegí *tu unidad.*",
  "bajada": "Tres plantas, doce departamentos. Tocá una unidad en el plano para ver su ficha.",
  "aclaracion": "Valores de lista por unidad, en USD. Forma de pago: 50% de anticipo y saldo en 12 o 18 cuotas. Superficies cubiertas según proyecto, sujetas a ajustes de obra. Imágenes ilustrativas.",
  "niveles": [
   {
    "id": "segundo-piso",
    "nombre": "Segundo piso · +5,46",
    "plano": "img/plano-pisos.webp",
    "nota": "Planta tipo del primer y segundo piso.",
    "unidades": [
     {
      "id": "uf-3a",
      "nombre": "Depto 3A",
      "etiqueta": "3A",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 99.5
      },
      "precio": 368150,
      "estado": "disponible",
      "poligono": "366,612 363,614 363,629 308,643 298,650 280,652 268,658 252,660 244,666 237,666 239,679 245,689 245,705 253,723 254,737 263,747 262,753 245,768 259,789 260,796 243,807 238,816 231,818 229,823 213,836 209,843 213,862 206,874 198,874 184,856 187,845 200,838 207,829 191,812 193,800 177,782 123,827 145,857 139,867 140,873 150,883 145,894 131,898 119,888 118,884 124,876 121,872 121,861 108,852 113,845 110,840 93,851 54,885 58,898 99,947 91,960 101,969 103,975 149,1032 183,1066 281,985 287,985 296,995 313,996 325,987 321,981 322,976 382,927 388,927 390,930 389,937 402,973 402,986 408,1008 411,1010 426,1009 442,1001 463,999 476,992 508,941 493,888 495,882 507,878 508,874 490,873 476,827 476,817 491,811 492,807 464,698 459,693 436,697 428,691 419,672 388,677 383,668 370,615",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 184.075",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-a.webp"
     },
     {
      "id": "uf-3b",
      "nombre": "Depto 3B",
      "etiqueta": "3B",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 89.5
      },
      "precio": 331150,
      "estado": "disponible",
      "poligono": "705,570 639,625 633,625 629,617 617,616 602,605 591,610 591,625 460,661 493,795 517,876 515,882 494,889 505,934 512,935 524,927 515,895 516,890 534,886 541,891 548,918 533,928 532,934 540,965 545,973 578,968 604,958 612,959 626,952 646,950 666,941 664,918 654,894 655,887 646,856 649,847 681,838 689,839 699,852 695,862 735,907 860,804 850,791 838,797 831,793 824,774 724,656 716,657 697,646 698,637 725,614 724,609 704,585 709,576",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 165.575",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-b.webp"
     },
     {
      "id": "uf-3c",
      "nombre": "Depto 3C",
      "etiqueta": "3C",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 87.5
      },
      "precio": 306250,
      "estado": "vendido",
      "poligono": "1113,305 1078,311 1061,288 1042,278 938,362 933,368 938,381 913,403 909,410 899,415 833,471 836,477 834,483 709,589 709,594 716,597 720,588 775,544 783,549 808,578 809,583 799,593 798,598 751,638 749,648 752,662 746,676 839,767 859,773 876,769 986,677 1009,654 1016,654 1022,661 1027,661 1056,598 1062,598 1081,618 1112,590 1139,558 1120,538 1114,526 1098,513 1094,502 1110,485 1149,453 1162,437 1164,396 1157,385 1164,379 1164,366 1137,337",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 153.125",
       "Saldo": "12 o 18 cuotas"
      }
     },
     {
      "id": "uf-3d",
      "nombre": "Depto 3D",
      "etiqueta": "3D",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 97.8
      },
      "precio": 342300,
      "estado": "vendido",
      "poligono": "1480,50 1439,58 1415,67 1424,102 1442,107 1448,113 1449,121 1436,128 1427,126 1415,130 1411,152 1405,159 1393,165 1382,166 1373,163 1364,155 1361,157 1360,168 1286,188 1280,186 1277,178 1278,169 1275,167 1269,170 1272,193 1250,195 1243,170 1245,157 1254,150 1253,146 1243,142 1238,131 1224,115 1213,108 1207,94 1190,76 1150,108 1135,128 1097,160 1126,196 1129,204 1106,225 1095,225 1071,246 1091,271 1099,274 1107,263 1112,261 1119,266 1124,276 1132,281 1158,314 1156,322 1144,334 1202,404 1197,413 1168,435 1156,440 1147,453 1093,500 1097,514 1108,521 1120,540 1139,558 1162,588 1174,586 1196,569 1232,535 1245,528 1251,519 1264,512 1294,487 1300,478 1307,476 1379,410 1324,345 1326,340 1385,325 1412,312 1422,313 1433,306 1434,291 1514,270 1538,258 1548,259 1556,252 1558,245 1551,232 1552,223 1543,211 1534,178 1533,151 1525,123 1518,120 1509,127 1501,126",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 171.150",
       "Saldo": "12 o 18 cuotas"
      }
     }
    ],
    "w": 1600,
    "h": 1120
   },
   {
    "id": "primer-piso",
    "nombre": "Primer piso · +2,73",
    "plano": "img/plano-pisos.webp",
    "nota": "Planta tipo del primer y segundo piso.",
    "unidades": [
     {
      "id": "uf-2a",
      "nombre": "Depto 2A",
      "etiqueta": "2A",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 99.5
      },
      "precio": 337597,
      "estado": "disponible",
      "poligono": "366,612 363,614 363,629 308,643 298,650 280,652 268,658 252,660 244,666 237,666 239,679 245,689 245,705 253,723 254,737 263,747 262,753 245,768 259,789 260,796 243,807 238,816 231,818 229,823 213,836 209,843 213,862 206,874 198,874 184,856 187,845 200,838 207,829 191,812 193,800 177,782 123,827 145,857 139,867 140,873 150,883 145,894 131,898 119,888 118,884 124,876 121,872 121,861 108,852 113,845 110,840 93,851 54,885 58,898 99,947 91,960 101,969 103,975 149,1032 183,1066 281,985 287,985 296,995 313,996 325,987 321,981 322,976 382,927 388,927 390,930 389,937 402,973 402,986 408,1008 411,1010 426,1009 442,1001 463,999 476,992 508,941 493,888 495,882 507,878 508,874 490,873 476,827 476,817 491,811 492,807 464,698 459,693 436,697 428,691 419,672 388,677 383,668 370,615",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 168.799",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-a.webp"
     },
     {
      "id": "uf-2b",
      "nombre": "Depto 2B",
      "etiqueta": "2B",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 89.5
      },
      "precio": 303668,
      "estado": "disponible",
      "poligono": "705,570 639,625 633,625 629,617 617,616 602,605 591,610 591,625 460,661 493,795 517,876 515,882 494,889 505,934 512,935 524,927 515,895 516,890 534,886 541,891 548,918 533,928 532,934 540,965 545,973 578,968 604,958 612,959 626,952 646,950 666,941 664,918 654,894 655,887 646,856 649,847 681,838 689,839 699,852 695,862 735,907 860,804 850,791 838,797 831,793 824,774 724,656 716,657 697,646 698,637 725,614 724,609 704,585 709,576",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 151.834",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-b.webp"
     },
     {
      "id": "uf-2c",
      "nombre": "Depto 2C",
      "etiqueta": "2C",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 87.5
      },
      "precio": 306250,
      "estado": "vendido",
      "poligono": "1113,305 1078,311 1061,288 1042,278 938,362 933,368 938,381 913,403 909,410 899,415 833,471 836,477 834,483 709,589 709,594 716,597 720,588 775,544 783,549 808,578 809,583 799,593 798,598 751,638 749,648 752,662 746,676 839,767 859,773 876,769 986,677 1009,654 1016,654 1022,661 1027,661 1056,598 1062,598 1081,618 1112,590 1139,558 1120,538 1114,526 1098,513 1094,502 1110,485 1149,453 1162,437 1164,396 1157,385 1164,379 1164,366 1137,337",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 153.125",
       "Saldo": "12 o 18 cuotas"
      }
     },
     {
      "id": "uf-2d",
      "nombre": "Depto 2D",
      "etiqueta": "2D",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 97.8
      },
      "precio": 342300,
      "estado": "vendido",
      "poligono": "1480,50 1439,58 1415,67 1424,102 1442,107 1448,113 1449,121 1436,128 1427,126 1415,130 1411,152 1405,159 1393,165 1382,166 1373,163 1364,155 1361,157 1360,168 1286,188 1280,186 1277,178 1278,169 1275,167 1269,170 1272,193 1250,195 1243,170 1245,157 1254,150 1253,146 1243,142 1238,131 1224,115 1213,108 1207,94 1190,76 1150,108 1135,128 1097,160 1126,196 1129,204 1106,225 1095,225 1071,246 1091,271 1099,274 1107,263 1112,261 1119,266 1124,276 1132,281 1158,314 1156,322 1144,334 1202,404 1197,413 1168,435 1156,440 1147,453 1093,500 1097,514 1108,521 1120,540 1139,558 1162,588 1174,586 1196,569 1232,535 1245,528 1251,519 1264,512 1294,487 1300,478 1307,476 1379,410 1324,345 1326,340 1385,325 1412,312 1422,313 1433,306 1434,291 1514,270 1538,258 1548,259 1556,252 1558,245 1551,232 1552,223 1543,211 1534,178 1533,151 1525,123 1518,120 1509,127 1501,126",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 171.150",
       "Saldo": "12 o 18 cuotas"
      }
     }
    ],
    "w": 1600,
    "h": 1120
   },
   {
    "id": "planta-baja",
    "nombre": "Planta baja · ±0,00",
    "plano": "img/plano-pb.webp",
    "nota": "Planta baja.",
    "unidades": [
     {
      "id": "uf-1a",
      "nombre": "Depto 1A",
      "etiqueta": "1A",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 98.9
      },
      "precio": 335561,
      "estado": "disponible",
      "poligono": "521,675 422,700 405,708 367,717 366,722 374,743 361,757 374,776 339,803 334,813 337,829 328,842 312,846 298,837 288,846 281,846 279,836 284,825 269,803 271,798 301,773 307,773 312,777 321,767 330,764 330,754 315,738 191,842 229,889 230,893 224,903 309,1004 315,1003 386,943 393,943 400,950 471,893 476,897 486,937 493,943 587,916 578,883 562,879 552,849 543,845 522,854 515,850 513,837 517,828 522,825 515,792 525,786 527,777 547,770 528,693",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 167.781",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-1a.webp"
     },
     {
      "id": "uf-1b",
      "nombre": "Depto 1B",
      "etiqueta": "1B",
      "tipologia": "2 ambientes",
      "sup": {
       "cubiertos": 65.15
      },
      "precio": 221050,
      "estado": "disponible",
      "poligono": "845,779 839,772 825,779 818,776 807,758 743,683 729,684 727,676 723,673 707,684 698,681 678,683 645,645 599,656 580,657 522,675 546,764 543,774 549,777 551,783 549,789 539,793 550,837 547,848 554,853 561,880 578,885 586,915 589,917 614,911 625,905 633,906 688,890 674,835 676,829 699,824 740,870 841,786",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 110.525",
       "Saldo": "12 o 18 cuotas"
      },
      "plano": "img/plano-uf-1b.webp"
     },
     {
      "id": "uf-1c",
      "nombre": "Depto 1C",
      "etiqueta": "1C",
      "tipologia": "2 ambientes",
      "sup": {
       "cubiertos": 62.9
      },
      "precio": 220150,
      "estado": "vendido",
      "poligono": "1022,392 977,391 960,406 961,415 967,422 966,427 962,429 943,426 932,417 927,417 896,444 883,449 817,505 966,679 1057,604 1051,591 1023,562 1017,550 1026,536 1038,530 1080,495 1083,487 1090,481 1074,449 1032,399",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 110.075",
       "Saldo": "12 o 18 cuotas"
      }
     },
     {
      "id": "uf-1d",
      "nombre": "Depto 1D",
      "etiqueta": "1D",
      "tipologia": "3 ambientes",
      "sup": {
       "cubiertos": 97.7
      },
      "precio": 341950,
      "estado": "vendido",
      "poligono": "1326,180 1182,218 1186,235 1184,243 1140,255 1098,208 1093,208 1088,215 1116,248 1115,260 1088,282 1079,286 1068,301 1026,336 1016,337 995,355 1046,419 1045,425 1053,427 1092,474 1080,488 1078,495 1041,526 1024,536 1021,544 1014,550 1071,619 1080,615 1131,569 1137,567 1238,482 1223,461 1213,453 1209,443 1212,434 1292,413 1296,410 1295,399 1299,395 1392,369 1360,244 1356,240 1343,240",
      "datos": {
       "Baños": "1",
       "Anticipo 50%": "USD 170.975",
       "Saldo": "12 o 18 cuotas"
      }
     }
    ],
    "w": 1600,
    "h": 1055
   }
  ]
 },
 "galeria": {
  "titulo": "Bahía Arrayanes, *el proyecto, la obra y el lugar.*",
  "imagenes": [
   {
    "src": "img/fachada-lateral.webp",
    "alt": "Render de la fachada lateral en madera"
   },
   {
    "src": "img/acceso.webp",
    "alt": "Render del acceso y las escaleras vidriadas"
   },
   {
    "src": "img/contrafrente.webp",
    "alt": "Render del contrafrente con balcones"
   },
   {
    "src": "img/nocturna-fachada.webp",
    "alt": "Render nocturno de la fachada"
   },
   {
    "src": "img/nocturna-acceso.webp",
    "alt": "Render nocturno del acceso"
   },
   {
    "src": "img/interior-cocina.webp",
    "alt": "Render interior: cocina con isla y salida al balcón"
   },
   {
    "src": "img/interior-living-2.webp",
    "alt": "Render interior: living comedor"
   },
   {
    "src": "img/interior-dormitorio-2.webp",
    "alt": "Render interior: dormitorio con ventana en esquina"
   },
   {
    "src": "img/cafe-deck.webp",
    "alt": "Cafetería: deck exterior"
   },
   {
    "src": "img/cafe-hogar-exterior.webp",
    "alt": "Cafetería: acceso y hogar vidriado"
   },
   {
    "src": "img/cafe-salon.webp",
    "alt": "Cafetería: salón con hogar y salida al jardín"
   },
   {
    "src": "img/cafe-barra.webp",
    "alt": "Cafetería: barra"
   },
   {
    "src": "img/cafe-ventanales.webp",
    "alt": "Cafetería: barra y ventanales al bosque"
   },
   {
    "src": "img/cafe-hogar.webp",
    "alt": "Cafetería: salón y hogar"
   },
   {
    "src": "img/obra-nov-frente.webp",
    "alt": "Avance de obra, noviembre 2026: frente del edificio"
   },
   {
    "src": "img/obra-nov-lago.webp",
    "alt": "Avance de obra, noviembre 2026: el edificio con el lago de fondo"
   },
   {
    "src": "img/obra-nov-balcones.webp",
    "alt": "Avance de obra, noviembre 2026: balcones"
   },
   {
    "src": "img/obra-nov-acceso.webp",
    "alt": "Avance de obra, noviembre 2026: acceso"
   },
   {
    "src": "img/obra-nov-camino.webp",
    "alt": "Avance de obra, noviembre 2026: camino de ingreso"
   },
   {
    "src": "img/entorno-lago-obra.webp",
    "alt": "Vista aérea del edificio, el bosque y el lago"
   },
   {
    "src": "img/entorno-peninsula.webp",
    "alt": "Vista aérea de la bahía y la cordillera"
   },
   {
    "src": "img/entorno-cordillera.webp",
    "alt": "Vista a la cordillera desde la obra"
   },
   {
    "src": "img/entorno-bosque-lago.webp",
    "alt": "Bosque y lago desde el terreno"
   },
   {
    "src": "img/entorno-cerro.webp",
    "alt": "Vista al cerro y al lago desde el terreno"
   },
   {
    "src": "img/ubicacion-referencias.webp",
    "alt": "Ubicación: Lago Nahuel Huapi, Puerto Angostura y el desarrollo"
   },
   {
    "src": "img/ubicacion-referencias-2.webp",
    "alt": "Ubicación: Lago Nahuel Huapi, Puerto Angostura y el desarrollo"
   }
  ]
 },
 "equipo": {
  "roles": [
   {
    "rol": "Construye",
    "nombre": "Nelli & Fenizi Construcciones S.R.L."
   },
   {
    "rol": "Comercializa",
    "nombre": "Patagónica Propiedades",
    "logo": "img/patagonica-color.png"
   }
  ]
 },
 "cierre": {
  "imagen": "img/nocturna-fachada.webp",
  "titulo": "Elegí tu unidad *mientras la obra avanza.*",
  "texto": "Te mostramos el proyecto y la obra en persona, y te acompañamos en cada paso."
 },
 "legal": "Imágenes ilustrativas. Superficies sujetas a ajustes de obra. Valores en dólares estadounidenses, sujetos a confirmación. Disponibilidad sujeta a confirmación.",
 "ubicacion": {
  "titulo": "A pasos del lago, *en la zona del Puerto.*",
  "texto": "Pilmaiquén 50, Villa La Angostura. A 100 m de Bahía Mansa y Bahía Brava y a 300 m del acceso al Bosque de Arrayanes.",
  "lat": -40.7814228,
  "lng": -71.6586476,
  "zona": "Zona Puerto",
  "rotulo": "Departamentos · Pilmaiquén 50",
  "referencias": [
   "centro",
   "bahia-mansa",
   "laguna-verde",
   "hospital",
   "cerro-bayo"
  ],
  "tiempos": [
   {
    "id": "bahia-mansa",
    "nombre": "Bosque de Arrayanes",
    "tiempo": "2 min"
   },
   {
    "id": "laguna-verde",
    "nombre": "Laguna Verde",
    "tiempo": "4 min"
   },
   {
    "id": "hospital",
    "nombre": "Hospital",
    "tiempo": "5 min"
   },
   {
    "id": "centro",
    "nombre": "Centro de la Villa",
    "tiempo": "8 min"
   },
   {
    "id": "cerro-bayo",
    "nombre": "Cerro Bayo",
    "tiempo": "16 min"
   },
   {
    "id": "",
    "nombre": "Bariloche · Aeropuerto",
    "tiempo": "1 h 05"
   }
  ]
 },
 "comercializa": {
  "direccion": "Cerro Bayo 69, Local 3 · Villa La Angostura, Neuquén"
 },
 "servicios": {
  "eyebrow": "Memoria técnica",
  "titulo": "Construido para *el clima de la Villa.*",
  "items": [
   {
    "icono": "seguridad",
    "titulo": "Fundación antisísmica",
    "texto": "147 pilotes hincados de 6 m, unidos con cabezales y vigas de fundación."
   },
   {
    "icono": "sol",
    "titulo": "Losa radiante",
    "texto": "Calefacción por losa y piso radiante con caldera dual individual (Peisa, Baxi o similar), que también da el agua caliente."
   },
   {
    "icono": "vista",
    "titulo": "Aberturas DVH",
    "texto": "Aluminio Aluar Módena II negro con doble vidriado hermético 4+9+4 mm."
   },
   {
    "icono": "montana",
    "titulo": "Techo para la nieve",
    "texto": "Cubierta a dos aguas sobre tirantes de madera, con lana de vidrio, membranas Isolant y Tyvek y chapa T101 negra."
   },
   {
    "icono": "llave",
    "titulo": "Ascensores panorámicos",
    "texto": "Dos ascensores hidráulicos con dos caras vidriadas. Uno baja hasta el subsuelo."
   },
   {
    "icono": "casa",
    "titulo": "Terminaciones",
    "texto": "Porcelanato, sanitarios Ferrum Bari, grifería FV Livi y puertas Oblak Gemma, o equivalentes."
   },
   {
    "icono": "agua",
    "titulo": "Agua asegurada",
    "texto": "Dos tanques de reserva de 3.000 l en el subsuelo, a resguardo del invierno, y planta de tratamiento cloacal."
   },
   {
    "icono": "cochera",
    "titulo": "Estacionamiento y bauleras",
    "texto": "Estacionamiento descubierto detrás del edificio. Bauleras en el subsuelo."
   }
  ]
 }
};
