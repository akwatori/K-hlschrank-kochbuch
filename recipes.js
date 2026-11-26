"use strict";

const INGREDIENT_GROUPS = {
  "Gemüse": {
    tomaten: "Tomaten", zwiebel: "Zwiebel", knoblauch: "Knoblauch", kartoffeln: "Kartoffeln",
    moehren: "Möhren", paprika: "Paprika", gurke: "Gurke", zitrone: "Zitrone",
  },
  "Vorrat": {
    nudeln: "Nudeln", reis: "Reis", brot: "Brot", kichererbsen: "Kichererbsen",
    linsen: "Rote Linsen", haferflocken: "Haferflocken", dosentomaten: "Dosentomaten",
  },
  "Kühlschrank": {
    eier: "Eier", feta: "Feta", kaese: "Käse", joghurt: "Naturjoghurt", milch: "Milch",
  },
  "Tiefkühlfach": {
    erbsen: "TK-Erbsen", spinat: "TK-Spinat",
  },
};

const INGREDIENTS = Object.assign({}, ...Object.values(INGREDIENT_GROUPS));

const RECIPES = [
  {
    id: "tomatenpasta", title: "Tomatenpasta", type: "Pasta", minutes: 20,
    description: "Nudeln mit einer schnellen, fruchtigen Tomatensoße.",
    ingredients: { nudeln: "200 g", dosentomaten: "1 Dose (400 g)", zwiebel: "1", knoblauch: "1 Zehe" },
    steps: [
      "Die Nudeln in Salzwasser nach Packungsangabe kochen.",
      "Zwiebel und Knoblauch fein schneiden und in etwas Öl anschwitzen. Die Dosentomaten zugeben und etwa 10 Minuten köcheln lassen.",
      "Die Soße mit Salz und Pfeffer abschmecken und mit den abgetropften Nudeln vermischen.",
    ],
  },
  {
    id: "reispfanne", title: "Reispfanne mit Ei", type: "Pfanne", minutes: 25,
    description: "Gebratener Reis mit Erbsen und Rührei.",
    ingredients: { reis: "150 g", eier: "2", erbsen: "150 g", zwiebel: "1" },
    steps: [
      "Den Reis nach Packungsangabe kochen und abgießen.",
      "Die Zwiebel würfeln und in Öl anbraten. Die Erbsen zugeben und nach Packungsangabe vollständig erhitzen. Dann den Reis unterheben.",
      "Alles an den Rand der Pfanne schieben. Die Eier in der freien Mitte aufschlagen, rühren und stocken lassen. Mit dem Reis mischen und würzen.",
    ],
  },
  {
    id: "kichererbsensalat", title: "Kichererbsensalat", type: "Salat", minutes: 15,
    description: "Knackige Gurke, Tomaten und Kichererbsen mit Zitronendressing.",
    ingredients: { kichererbsen: "1 Dose (ca. 240 g Abtropfgewicht)", gurke: "½", tomaten: "2", zitrone: "½" },
    steps: [
      "Die Kichererbsen abgießen und abspülen. Gurke und Tomaten in Würfel schneiden.",
      "Zitronensaft mit 2 EL Öl, Salz und Pfeffer verrühren.",
      "Zutaten und Dressing mischen. Kurz ziehen lassen und abschmecken.",
    ],
  },
  {
    id: "kartoffelecken", title: "Kartoffelecken mit Dip", type: "Ofengericht", minutes: 35,
    description: "Knusprige Kartoffeln mit einem Zitronen-Joghurt-Dip.",
    ingredients: { kartoffeln: "500 g", joghurt: "150 g", zitrone: "½" },
    steps: [
      "Den Ofen auf 220 °C Ober-/Unterhitze vorheizen. Kartoffeln waschen und in schmale Spalten schneiden.",
      "Die Spalten mit Öl, Salz und Pfeffer mischen und auf ein Blech legen. Etwa 25 bis 30 Minuten backen und einmal wenden.",
      "Joghurt mit Zitronensaft und Salz verrühren und zu den Kartoffeln reichen.",
    ],
  },
  {
    id: "spinatomelett", title: "Spinat-Feta-Omelett", type: "Pfanne", minutes: 20,
    description: "Ein saftiges Omelett mit Spinat und zerbröseltem Feta.",
    ingredients: { eier: "4", spinat: "150 g", feta: "80 g" },
    steps: [
      "Den Spinat nach Packungsangabe in einer Pfanne vollständig erhitzen und überschüssiges Wasser verdampfen lassen.",
      "Eier mit Pfeffer verquirlen. Etwas Öl zum Spinat geben und die Eier darüber gießen.",
      "Den Feta darüberbröseln. Das Omelett bei niedriger Hitze mit Deckel stocken lassen und zusammenklappen.",
    ],
  },
  {
    id: "linsensuppe", title: "Rote Linsensuppe", type: "Suppe", minutes: 30,
    description: "Eine herzhafte Suppe mit Möhren und Tomaten.",
    ingredients: { linsen: "150 g", moehren: "2", zwiebel: "1", dosentomaten: "½ Dose (200 g)" },
    steps: [
      "Die Linsen abspülen. Möhren und Zwiebel klein würfeln.",
      "Die Zwiebel in Öl anschwitzen. Möhren, Linsen, Tomaten und etwa 500 ml Wasser dazugeben.",
      "Etwa 20 Minuten köcheln, bis die Linsen weich sind. Mit Salz und Pfeffer abschmecken.",
    ],
  },
  {
    id: "tomatenbrot", title: "Überbackenes Tomatenbrot", type: "Ofengericht", minutes: 15,
    description: "Geröstetes Brot mit Tomaten und geschmolzenem Käse.",
    ingredients: { brot: "4 Scheiben", tomaten: "2", kaese: "100 g" },
    steps: [
      "Den Ofen auf 220 °C Ober-/Unterhitze vorheizen. Tomaten und Käse in Scheiben schneiden.",
      "Das Brot mit Tomaten belegen, pfeffern und mit Käse bedecken.",
      "Die Brote auf einem Blech 6 bis 8 Minuten überbacken, bis der Käse geschmolzen ist.",
    ],
  },
  {
    id: "moehrenpuffer", title: "Möhren-Hafer-Puffer", type: "Pfanne", minutes: 25,
    description: "Goldbraune Gemüse-Puffer mit vier Hauptzutaten.",
    ingredients: { moehren: "250 g", haferflocken: "70 g", eier: "2", joghurt: "100 g" },
    steps: [
      "Die Möhren fein reiben. Mit Haferflocken, Eiern, Salz und Pfeffer vermengen und 5 Minuten quellen lassen.",
      "Kleine Portionen in eine geölte Pfanne geben, flach drücken und bei mittlerer Hitze auf beiden Seiten goldbraun und ganz durchbraten.",
      "Den Joghurt glatt rühren, salzen und als Dip servieren.",
    ],
  },
  {
    id: "erbsensuppe", title: "Cremige Erbsensuppe", type: "Suppe", minutes: 25,
    description: "Eine grüne Suppe aus Erbsen, Kartoffel und Milch.",
    ingredients: { erbsen: "300 g", kartoffeln: "1 mittelgroße", zwiebel: "1", milch: "100 ml" },
    steps: [
      "Kartoffel und Zwiebel würfeln. Die Zwiebel in Öl anschwitzen, die Kartoffel und etwa 300 ml Wasser zugeben und 12 Minuten köcheln.",
      "Die Erbsen zugeben und nach Packungsangabe vollständig erhitzen.",
      "Die Suppe vom Herd nehmen, pürieren, die Milch unterrühren und mit Salz und Pfeffer abschmecken.",
    ],
  },
  {
    id: "paprikareis", title: "Paprikareis mit Feta", type: "Pfanne", minutes: 25,
    description: "Eine schnelle Reispfanne mit süßer Paprika und Feta.",
    ingredients: { reis: "150 g", paprika: "2", zwiebel: "1", feta: "100 g" },
    steps: [
      "Reis nach Packungsangabe garen. Paprika in Streifen und die Zwiebel in kleine Würfel schneiden.",
      "Paprika und Zwiebel in Öl anbraten, bis die Paprika weich ist. Reis unterheben und würzen.",
      "Den Feta zerbröseln und über die fertige Reispfanne geben.",
    ],
  },
  {
    id: "gurkenbrot", title: "Gurkenbrote mit Feta", type: "Brotzeit", minutes: 10,
    description: "Geröstetes Brot mit Feta-Joghurt-Creme und frischer Gurke.",
    ingredients: { brot: "4 Scheiben", gurke: "½", feta: "100 g", joghurt: "2 EL" },
    steps: [
      "Die Brotscheiben rösten. Gurke in dünne Scheiben schneiden.",
      "Feta mit einer Gabel zerdrücken, mit Joghurt verrühren und pfeffern.",
      "Die Creme auf die Brote streichen und mit Gurkenscheiben belegen.",
    ],
  },
  {
    id: "kichererbsenpfanne", title: "Kichererbsen aus der Pfanne", type: "Pfanne", minutes: 20,
    description: "Kichererbsen in einer warmen Tomatensoße mit Spinat.",
    ingredients: { kichererbsen: "1 Dose (ca. 240 g Abtropfgewicht)", dosentomaten: "1 Dose (400 g)", spinat: "150 g", knoblauch: "1 Zehe" },
    steps: [
      "Kichererbsen abgießen und abspülen. Den Knoblauch hacken und in Öl kurz anschwitzen.",
      "Dosentomaten und Spinat zugeben. Köcheln lassen, bis der Spinat nach Packungsangabe vollständig erhitzt ist.",
      "Kichererbsen unterrühren, alles gut erhitzen und mit Salz und Pfeffer abschmecken.",
    ],
  },
];

if (typeof module === "object" && module.exports) module.exports = { INGREDIENT_GROUPS, INGREDIENTS, RECIPES };
