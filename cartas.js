// ============================================================
//  Edita este archivo: es lo único que tienes que tocar.
// ============================================================

const GRUPO = "Proyección Folklórica Herederos de Cicumba";
const ANIO  = "2026";                  // año que empieza
const FIRMA = "Coordinación de Comunicaciones";  // firma por defecto

// Una entrada por integrante (nombre y apellido, sin repetir).
//   nombre: como aparece en el sobre
//   carta:  el texto. Una línea en blanco separa los párrafos.
//   firma:  (opcional) si la carta la firma otra persona
// La página los ordena alfabéticamente sola.
const INTEGRANTES = [
  { // 1
    nombre: "Fabiola Bautista",
    carta: `Fabiola:

Escribe aquí el mensaje.`
  },
  { // 2
    nombre: "Rosbel Benítez",
    carta: `Rosbel:

Escribe aquí el mensaje.`
  },
  { // 3
    nombre: "Raquel Espinoza",
    carta: `Raquel:

Escribe aquí el mensaje.`
  },
  { // 4
    nombre: "Bryan Castellanos",
    carta: `Bryan:

Escribe aquí el mensaje.`
  },
  { // 5
    nombre: "Diana Fernández",
    carta: `Diana:

Escribe aquí el mensaje.`
  },
  { // 6
    nombre: "Elmer López",
    carta: `Elmer:

Escribe aquí el mensaje.`
  },
  { // 7
    nombre: "Samira García",
    carta: `Samira:

Escribe aquí el mensaje.`
  },
  { // 8
    nombre: "Samuel Gonzales",
    carta: `Samuel:

Escribe aquí el mensaje.`
  },
  { // 9
    nombre: "Olvin Varillas",
    carta: `Olvin:

Escribe aquí el mensaje.`
  },
  { // 10
    nombre: "Eduardo Gómez",
    carta: `Eduardo:

Escribe aquí el mensaje.`
  },
  { // 11
    nombre: "Josué Quiroz",
    carta: `Josué:

Escribe aquí el mensaje.`
  },
  { // 12
    nombre: "Keisy Cantarero",
    carta: `Keisy:

Escribe aquí el mensaje.`
  },
  { // 13
    nombre: "Angie Murillo",
    carta: `Angie:

Escribe aquí el mensaje.`
  },
  { // 14
    nombre: "Hillary Navarro",
    carta: `Hillary:

Escribe aquí el mensaje.`
  },
  { // 15
    nombre: "Karina Díaz",
    carta: `Karina:

Escribe aquí el mensaje.`
  },
  { // 16
    nombre: "Liseska Pineda",
    carta: `Liseska:

Escribe aquí el mensaje.`
  },
  { // 17
    nombre: "Maurer Cruz",
    carta: `Maurer:

Escribe aquí el mensaje.`
  },
  { // 18
    nombre: "Annette Reyes",
    carta: `Annette:

Escribe aquí el mensaje.`
  },
  { // 19
    nombre: "Dagoberto Doblado",
    carta: `Dagoberto:

Escribe aquí el mensaje.`
  },
  { // 20
    nombre: "Darvin Vásquez",
    carta: `Darvin:

Escribe aquí el mensaje.`
  },
  { // 21
    nombre: "Eduardo Ramos",
    carta: `Eduardo:

Escribe aquí el mensaje.`
  },
  { // 22
    nombre: "Efraín Dubón",
    carta: `Efraín:

Escribe aquí el mensaje.`
  },
  { // 23
    nombre: "Fernando Martínez",
    carta: `Fernando:

Escribe aquí el mensaje.`
  },
  { // 24
    nombre: "Héctor Herrera",
    carta: `Héctor:

Escribe aquí el mensaje.`
  },
  { // 25
    nombre: "Jorge González",
    carta: `Jorge:

Escribe aquí el mensaje.`
  },
  { // 26
    nombre: "Leonardo Pineda",
    carta: `Leonardo:

Escribe aquí el mensaje.`
  },
  { // 27
    nombre: "María Domínguez",
    carta: `María:

Escribe aquí el mensaje.`
  },
  { // 28
    nombre: "Nancy Rodríguez",
    carta: `Nancy:

Escribe aquí el mensaje.`
  },
  { // 29
    nombre: "Sthephanie Cruz",
    carta: `Sthephanie:

Escribe aquí el mensaje.`
  },
  { // 30
    nombre: "Victoria Aguilar",
    carta: `Victoria:

Escribe aquí el mensaje.`
  },
  { // 31
    nombre: "Belén Andrade",
    carta: `Belén:

Escribe aquí el mensaje.`
  },
  { // 32
    nombre: "David López",
    carta: `David:

Escribe aquí el mensaje.`
  },
  { // 33
    nombre: "Esmeralda Alvarado",
    carta: `Esmeralda:

Escribe aquí el mensaje.`
  },
  { // 34
    nombre: "Fabián Ponce",
    carta: `Fabián:

Escribe aquí el mensaje.`
  },
  { // 35
    nombre: "Gixi Martínez",
    carta: `Gixi:

Escribe aquí el mensaje.`
  },
  { // 36
    nombre: "Jackeline Varela",
    carta: `Jackeline:

Escribe aquí el mensaje.`
  },
  { // 37
    nombre: "Jenifer Benítez",
    carta: `Jenifer:

Escribe aquí el mensaje.`
  },
  { // 38
    nombre: "Josmary Marcia",
    carta: `Josmary:

Escribe aquí el mensaje.`
  },
  { // 39
    nombre: "Juan Pineda",
    carta: `Juan:

Escribe aquí el mensaje.`
  },
  { // 40
    nombre: "Karlet Barahona",
    carta: `Karlet:

Escribe aquí el mensaje.`
  },
  { // 41
    nombre: "Madizon Pineda",
    carta: `Madizon:

Escribe aquí el mensaje.`
  },
  { // 42
    nombre: "Miguel Orellana",
    carta: `Miguel:

Escribe aquí el mensaje.`
  },
  { // 43
    nombre: "Moisés Herrera",
    carta: `Moisés:

Escribe aquí el mensaje.`
  },
  { // 44
    nombre: "Sayda Lainez",
    carta: `Sayda:

Escribe aquí el mensaje.`
  },
  { // 45
    nombre: "Valeria Chinchilla",
    carta: `Valeria:

Escribe aquí el mensaje.`
  },
  { // 46
    nombre: "Yessenia Portillo",
    carta: `Yessenia:

Escribe aquí el mensaje.`
  },
  { // 47
    nombre: "Yuk Duan",
    carta: `Yuk:

Escribe aquí el mensaje.`
  },
  { // 48
    nombre: "Lidio Rivera",
    carta: `Lidio:

Escribe aquí el mensaje.`
  },
  { // 49
    nombre: "Melissa Rodríguez",
    carta: `Melissa:

Escribe aquí el mensaje.`
  },
  { // 50
    nombre: "Dilma Sánchez",
    carta: `Dilma:

Escribe aquí el mensaje.`
  },
  { // 51
    nombre: "Sally Andrade",
    carta: `Sally:

Escribe aquí el mensaje.`
  },
  { // 52
    nombre: "Sissi Guevara",
    carta: `Sissi:

Escribe aquí el mensaje.`
  },
  { // 53
    nombre: "Sofía Mejía",
    carta: `Sofía:

Escribe aquí el mensaje.`
  },
  { // 54
    nombre: "Amy Tosta",
    carta: `Amy:

Escribe aquí el mensaje.`
  },
  { // 55
    nombre: "Angie Tinoco",
    carta: `Angie:

Escribe aquí el mensaje.`
  },
  { // 56
    nombre: "Tatiana Franco",
    carta: `Tatiana:

Escribe aquí el mensaje.`
  },
  { // 57
    nombre: "Aminta Villalobos",
    carta: `Aminta:

Escribe aquí el mensaje.`
  },
  { // 58
    nombre: "Eyby Rodríguez",
    carta: `Eyby:

Escribe aquí el mensaje.`
  },
  { // 59
    nombre: "Dailyn Escoto",
    carta: `Dailyn:

Escribe aquí el mensaje.`
  },
  { // 60
    nombre: "Alejandra Villanueva",
    carta: `Alejandra:

Escribe aquí el mensaje.`
  },
  { // 61
    nombre: "Ana Guevara",
    carta: `Ana:

Escribe aquí el mensaje.`
  },
  { // 62
    nombre: "Edwin Flores",
    carta: `Edwin:

Escribe aquí el mensaje.`
  },
  { // 63
    nombre: "Daniela Escoto",
    carta: `Daniela:

Escribe aquí el mensaje.`
  },
  { // 64
    nombre: "Andrea Monterroso",
    carta: `Andrea:

Escribe aquí el mensaje.`
  },
  { // 65
    nombre: "Katherine Castro",
    carta: `Katherine:

Escribe aquí el mensaje.`
  },
  { // 66
    nombre: "Pamela Chacón",
    carta: `Pamela:

Escribe aquí el mensaje.`
  },
  { // 67
    nombre: "Dazled Pineda",
    carta: `Dazled:

Escribe aquí el mensaje.`
  },
  { // 68
    nombre: "Dariela Bonilla",
    carta: `Dariela:

Escribe aquí el mensaje.`
  },
  { // 69
    nombre: "Evelin Chicas",
    carta: `Evelin:

Escribe aquí el mensaje.`
  },
  { // 70
    nombre: "Anahy Amaya",
    carta: `Anahy:

Escribe aquí el mensaje.`
  },
  { // 71
    nombre: "Lines Del Cid",
    carta: `Lines:

Escribe aquí el mensaje.`
  },
  { // 72
    nombre: "Paola Martínez",
    carta: `Paola:

Escribe aquí el mensaje.`
  },
  { // 73
    nombre: "Keisy Aguilar",
    carta: `Keisy:

Escribe aquí el mensaje.`
  },
  { // 74
    nombre: "Nataly Peña",
    carta: `Nataly:

Escribe aquí el mensaje.`
  },
  { // 75
    nombre: "Odalis Milla",
    carta: `Odalis:

Escribe aquí el mensaje.`
  },
  { // 76
    nombre: "Allan Ardón",
    carta: `Allan:

Escribe aquí el mensaje.`
  },
  { // 77
    nombre: "Paola Baltodano",
    carta: `Paola:

Escribe aquí el mensaje.`
  },
  { // 78
    nombre: "Luis Ramos",
    carta: `Luis:

Escribe aquí el mensaje.`
  },
  { // 79
    nombre: "Ángela Orellana",
    carta: `Ángela:

Escribe aquí el mensaje.`
  },
  { // 80
    nombre: "Giselle López",
    carta: `Giselle:

Escribe aquí el mensaje.`
  },
];
