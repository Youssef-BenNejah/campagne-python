import { randomFloat, randomInt } from "../../lib/random";
import type { Exercise } from "./types";

export const optimisationExercises: Exercise[] = [
  {
    id: "ecart-minimal",
    topicId: "optimisation",
    title: "L'écart minimal",
    difficulty: 2,
    sourceNote: "Adapté de 06_optimisation.md — Exemple 2 (document_25077 (15).pdf)",
    briefing:
      "t est un tableau d'au moins deux entiers. Écris la fonction ecart_min(t) " +
      "qui renvoie le plus petit écart |t[i+1] - t[i]| entre deux éléments " +
      "successifs du tableau.",
    constraints: ["2 ≤ len(t) ≤ 30", "les éléments sont des entiers"],
    example: {
      input: "t = [12, 45, 7, 89, 23, 56]",
      output: "33",
    },
    functionName: "ecart_min",
    starterCode: `def ecart_min(t):
    # Renvoie le plus petit ecart entre deux elements successifs de t.
    pass
`,
    referenceSolution: `def ecart_min(t):
    mini = abs(t[1] - t[0])
    for i in range(1, len(t) - 1):
        ecart = abs(t[i + 1] - t[i])
        if ecart < mini:
            mini = ecart
    return mini
`,
    fixedCases: [{ description: "Exemple du cours", args: [[12, 45, 7, 89, 23, 56]] }],
    randomCase: () => {
      const n = randomInt(3, 10);
      const t = Array.from({ length: n }, () => randomInt(-50, 50));
      return [t];
    },
  },
  {
    id: "maximum-et-indice",
    topicId: "optimisation",
    title: "Le maximum et sa position",
    difficulty: 1,
    sourceNote: "Adapté de 06_optimisation.md — Exemple 1",
    briefing:
      "Écris la fonction maximum(t) qui renvoie un couple (valeur_max, indice) : " +
      "la valeur maximale du tableau t et l'indice de sa première occurrence.",
    constraints: ["1 ≤ len(t) ≤ 30"],
    example: { input: "t = [12, 45, 7, 89, 23, 56]", output: "(89, 3)" },
    functionName: "maximum",
    starterCode: `def maximum(t):
    # Renvoie un couple (valeur_max, indice).
    pass
`,
    referenceSolution: `def maximum(t):
    imax = 0
    for i in range(1, len(t)):
        if t[i] > t[imax]:
            imax = i
    return (t[imax], imax)
`,
    fixedCases: [{ description: "Exemple du cours", args: [[12, 45, 7, 89, 23, 56]] }],
    randomCase: () => {
      const n = randomInt(2, 10);
      return [Array.from({ length: n }, () => randomInt(-50, 50))];
    },
  },
  {
    id: "rectangle-inscrit-perimetre",
    topicId: "optimisation",
    title: "Le rectangle inscrit dans un cercle",
    difficulty: 2,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 2",
    briefing:
      "Un rectangle de largeur x est inscrit dans un cercle de rayon r " +
      "(y = √(4r² - x²)). Écris la fonction perimetre(x, r) qui renvoie le " +
      "périmètre du rectangle, 2·(x + y).",
    expectsLoop: false,
    constraints: ["r > 0", "0 < x < 2r"],
    example: { input: "x = 2, r = 2", output: "≈ 10.93" },
    functionName: "perimetre",
    starterCode: `def perimetre(x, r):
    # Renvoie le perimetre du rectangle inscrit dans le cercle de rayon r.
    pass
`,
    referenceSolution: `def perimetre(x, r):
    from math import sqrt
    y = sqrt(4 * r * r - x * x)
    return 2 * (x + y)
`,
    tolerance: 1e-6,
    fixedCases: [{ description: "Exemple", args: [2, 2] }],
    randomCase: () => {
      const r = randomFloat(1, 10, 2);
      const x = randomFloat(0.1, 1.9 * r, 2);
      return [x, r];
    },
  },
  {
    id: "volume-boite-carton",
    topicId: "optimisation",
    title: "Le volume de la boîte en carton",
    difficulty: 1,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 6 (boîte parallélépipédique)",
    briefing:
      "On découpe aux quatre coins d'une feuille carrée de côté cote des " +
      "carrés de côté x, puis on relève les bords pour former une boîte. " +
      "Écris la fonction volume_boite(x, cote) qui renvoie le volume " +
      "V(x) = x × (cote - 2x)².",
    expectsLoop: false,
    constraints: ["cote > 0", "0 < x < cote / 2"],
    example: { input: "x = 2, cote = 10", output: "72" },
    functionName: "volume_boite",
    starterCode: `def volume_boite(x, cote):
    # Renvoie le volume de la boite : x * (cote - 2x)^2.
    pass
`,
    referenceSolution: `def volume_boite(x, cote):
    return x * (cote - 2 * x) ** 2
`,
    tolerance: 1e-6,
    fixedCases: [{ description: "Exemple du cours (feuille de 10 cm)", args: [2, 10] }],
    randomCase: () => {
      const cote = randomFloat(4, 30, 2);
      const x = randomFloat(0.1, cote / 2 - 0.1, 2);
      return [x, cote];
    },
  },
  {
    id: "surface-cylindre-min",
    topicId: "optimisation",
    title: "La surface d'une boîte cylindrique",
    difficulty: 1,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 3 (MIN_SURF)",
    briefing:
      "Une boîte cylindrique fermée de rayon r et de volume V donné a pour " +
      "surface totale S(r) = 2πr² + 2V/r. Écris la fonction " +
      "surface_cylindre(r, v) qui renvoie cette surface.",
    expectsLoop: false,
    constraints: ["r > 0", "v > 0"],
    example: { input: "r = 5, v = 500", output: "≈ 357.08" },
    functionName: "surface_cylindre",
    starterCode: `def surface_cylindre(r, v):
    # Renvoie S(r) = 2*pi*r^2 + 2*v/r.
    pass
`,
    referenceSolution: `def surface_cylindre(r, v):
    from math import pi
    return 2 * pi * r * r + 2 * v / r
`,
    tolerance: 1e-4,
    fixedCases: [{ description: "Exemple", args: [5, 500] }],
    randomCase: () => [randomFloat(0.5, 20, 2), randomFloat(10, 2000, 2)],
  },
  {
    id: "aire-rectangle-triangle",
    topicId: "optimisation",
    title: "L'aire du rectangle inscrit dans un triangle",
    difficulty: 1,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 4",
    briefing:
      "Dans le triangle rectangle ABC (AB = 3, AC = 2), le rectangle AMNP " +
      "inscrit a pour aire A(x) = -2/3·x² + 2x, où x = AM ∈ [0, 3]. Écris " +
      "la fonction aire_rectangle(x) qui renvoie cette aire.",
    expectsLoop: false,
    constraints: ["0 ≤ x ≤ 3"],
    example: { input: "x = 1.5", output: "1.5" },
    functionName: "aire_rectangle",
    starterCode: `def aire_rectangle(x):
    # Renvoie A(x) = -2/3 * x**2 + 2*x.
    pass
`,
    referenceSolution: `def aire_rectangle(x):
    return (-2 / 3) * x * x + 2 * x
`,
    tolerance: 1e-6,
    fixedCases: [{ description: "Sommet de la parabole (x=1.5)", args: [1.5] }],
    randomCase: () => [randomFloat(0, 3, 2)],
  },
  {
    id: "meilleur-x-volume-boite",
    topicId: "optimisation",
    title: "Le meilleur côté à découper",
    difficulty: 3,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 6, fonction Valeur(pas)",
    briefing:
      "Reprends le principe de la boîte en carton (V(x) = x × (cote - 2x)²). " +
      "Écris la fonction meilleur_x_volume_boite(cote, pas) qui balaye les " +
      "valeurs de x = pas, 2×pas, 3×pas, ... (tant que x < cote/2) et renvoie " +
      "la valeur de x donnant le plus grand volume.",
    constraints: ["cote > 0", "0 < pas < cote / 2"],
    example: { input: "cote = 10, pas = 0.01", output: "≈ 1.67" },
    functionName: "meilleur_x_volume_boite",
    tolerance: 1e-2,
    starterCode: `def meilleur_x_volume_boite(cote, pas):
    # Balaye x par pas de "pas" et renvoie le x qui maximise le volume.
    pass
`,
    referenceSolution: `def volume_boite(x, cote):
    return x * (cote - 2 * x) ** 2


def meilleur_x_volume_boite(cote, pas):
    n = int((cote / 2) / pas)
    meilleur_x = pas
    meilleur_v = volume_boite(pas, cote)
    for i in range(1, n):
        x = i * pas
        v = volume_boite(x, cote)
        if v > meilleur_v:
            meilleur_v = v
            meilleur_x = x
    return meilleur_x
`,
    fixedCases: [{ description: "Feuille de 10 cm", args: [10, 0.01] }],
    randomCaseCount: 2,
    randomCase: () => [randomInt(6, 20), 0.01],
  },
  {
    id: "surface-min-boite-carree",
    topicId: "optimisation",
    title: "La boîte de rangement la plus économique",
    difficulty: 3,
    sourceNote: "Adapté de 06_optimisation.md — Exercice 7bis (MIN_SURF_BOITE)",
    briefing:
      "Une boîte sans couvercle, à base carrée de côté c et de hauteur h, a " +
      "un volume V = c²×h fixé, donc h = V/c², et sa surface est " +
      "S(c) = c² + 4ch. Écris la fonction surface_min_boite(v, pas) qui " +
      "balaye c = pas, 2×pas, ... (tant que c < 30) et renvoie la plus " +
      "petite surface trouvée.",
    constraints: ["200 ≤ v ≤ 8000", "0 < pas < 1"],
    example: { input: "v = 500, pas = 0.01", output: "300.0" },
    functionName: "surface_min_boite",
    tolerance: 1e-1,
    starterCode: `def surface_min_boite(v, pas):
    # Balaye le cote c par pas de "pas" (0 < c < 30) et renvoie la plus
    # petite surface S(c) = c**2 + 4*c*(v/c**2).
    pass
`,
    referenceSolution: `def surface_boite(c, v):
    h = v / (c * c)
    return c * c + 4 * c * h


def surface_min_boite(v, pas):
    n = int(30 / pas)
    meilleure_s = surface_boite(pas, v)
    for i in range(1, n):
        c = i * pas
        s = surface_boite(c, v)
        if s < meilleure_s:
            meilleure_s = s
    return meilleure_s
`,
    fixedCases: [{ description: "Exemple du cours (V=500 → S=300)", args: [500, 0.01] }],
    randomCaseCount: 2,
    randomCase: () => [randomInt(200, 8000), 0.01],
  },
];
