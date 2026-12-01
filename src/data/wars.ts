import type { Exercise } from "./exercises/types";

export interface War extends Exercise {
  /** Sectors that must be cleared before this front unlocks. */
  requiredTopicIds: string[];
  /**
   * How many exercises of each sector (parallel to requiredTopicIds) must be
   * cleared to unlock this front. Fixed at authoring time rather than
   * derived from the sector's current exercise count — otherwise adding
   * more practice exercises to a sector later would silently raise the bar
   * on fronts that were already reachable, re-locking progress students had
   * already earned.
   */
  requiredCounts: number[];
}

export const wars: War[] = [
  {
    id: "front-tri-recherche",
    topicId: "guerre",
    requiredTopicIds: ["tri", "recherche"],
    requiredCounts: [3, 3],
    title: "Front Tri & Recherche",
    difficulty: 3,
    sourceNote: "Combine 01_tri.md (tri par sélection) et 02_recherche.md (dichotomie)",
    briefing:
      "Écris la fonction trouver_position(t, x) qui trie d'abord t par ordre " +
      "croissant, puis retrouve l'indice de x dans le tableau trié par " +
      "recherche dichotomique (-1 si absent).",
    constraints: ["2 ≤ len(t) ≤ 30"],
    example: { input: "t = [43, 12, 89, 7, 56], x = 56", output: "3" },
    functionName: "trouver_position",
    starterCode: `def trouver_position(t, x):
    # 1. Trie t par ordre croissant (tri par selection).
    # 2. Cherche x dans le tableau trie par dichotomie.
    pass
`,
    referenceSolution: `def trouver_position(t, x):
    t = list(t)
    n = len(t)
    for i in range(n):
        mini = i
        for j in range(i + 1, n):
            if t[j] < t[mini]:
                mini = j
        t[i], t[mini] = t[mini], t[i]

    deb = 0
    fin = n - 1
    p = -1
    while p == -1 and deb <= fin:
        m = (deb + fin) // 2
        if x > t[m]:
            deb = m + 1
        elif x < t[m]:
            fin = m - 1
        else:
            p = m
    return p
`,
    fixedCases: [
      { description: "Exemple (présent)", args: [[43, 12, 89, 7, 56], 56] },
      { description: "Absent", args: [[43, 12, 89, 7, 56], 100] },
    ],
    randomCase: () => {
      const n = 4 + Math.floor(Math.random() * 6);
      const t = Array.from({ length: n }, () => Math.floor(Math.random() * 100));
      const x = Math.random() < 0.5 ? t[Math.floor(Math.random() * n)] : 200;
      return [t, x];
    },
  },
  {
    id: "front-arithmetique-proprietes",
    topicId: "guerre",
    requiredTopicIds: ["calcul-arithmetique", "proprietes-numeriques"],
    requiredCounts: [3, 3],
    title: "Front Arithmétique & Propriétés",
    difficulty: 3,
    sourceNote: "Combine 03_calcul_arithmetique.md (PPCM) et 10_...md (nombre oblong)",
    briefing:
      "Écris la fonction ppcm_oblong(a, b) qui calcule le PPCM de a et b, puis " +
      "le renvoie seulement s'il est oblong (produit de deux entiers " +
      "consécutifs) ; sinon renvoie -1.",
    constraints: ["1 ≤ a, b ≤ 200"],
    example: { input: "a = 3, b = 4", output: "12" },
    functionName: "ppcm_oblong",
    starterCode: `def ppcm_oblong(a, b):
    # 1. Calcule le PPCM de a et b.
    # 2. Renvoie-le s'il est oblong, sinon renvoie -1.
    pass
`,
    referenceSolution: `def ppcm_oblong(a, b):
    if a > b:
        maxi, mini = a, b
    else:
        maxi, mini = b, a
    m = maxi
    while m % mini != 0:
        m = m + maxi

    i = 0
    while i * (i + 1) < m:
        i = i + 1
    if i * (i + 1) == m:
        return m
    return -1
`,
    fixedCases: [
      { description: "PPCM oblong (12 = 3×4)", args: [3, 4] },
      { description: "PPCM non oblong", args: [5, 7] },
    ],
    randomCase: () => [
      1 + Math.floor(Math.random() * 200),
      1 + Math.floor(Math.random() * 200),
    ],
  },
  {
    id: "front-tableaux-enregistrements",
    topicId: "guerre",
    requiredTopicIds: ["tableaux-2d", "enregistrements-serie"],
    requiredCounts: [3, 3],
    title: "Front Tableaux & Enregistrements",
    difficulty: 3,
    sourceNote: "Combine 09_tableaux_2d.md (parcours de matrice) et 11_...md (ELEVE)",
    briefing:
      "matrice est une liste de lignes (une ligne de notes par élève) et noms " +
      "la liste de leurs noms, alignée par position. Écris la fonction " +
      "meilleure_moyenne(matrice, noms) qui renvoie le nom de l'élève ayant " +
      "la meilleure moyenne.",
    constraints: ["2 ≤ len(matrice) ≤ 10", "chaque ligne a au moins 1 note"],
    example: {
      input: 'matrice = [[12, 14], [16, 18]]\nnoms = ["Ali", "Rim"]',
      output: '"Rim"',
    },
    functionName: "meilleure_moyenne",
    starterCode: `def meilleure_moyenne(matrice, noms):
    # Renvoie le nom de l'eleve ayant la meilleure moyenne de ligne.
    pass
`,
    referenceSolution: `def meilleure_moyenne(matrice, noms):
    meilleur = 0
    meilleure_moy = sum(matrice[0]) / len(matrice[0])
    for i in range(1, len(matrice)):
        moy = sum(matrice[i]) / len(matrice[i])
        if moy > meilleure_moy:
            meilleure_moy = moy
            meilleur = i
    return noms[meilleur]
`,
    tolerance: 1e-6,
    fixedCases: [
      {
        description: "Exemple",
        args: [[[12, 14], [16, 18]], ["Ali", "Rim"]],
      },
    ],
    randomCase: () => {
      const names = ["Ali", "Rim", "Omar", "Lyna"];
      const n = 2 + Math.floor(Math.random() * 2);
      const selected = names.slice(0, n);
      const matrice = selected.map(() =>
        Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () =>
          Number((Math.random() * 20).toFixed(2)),
        ),
      );
      return [matrice, selected];
    },
  },
  {
    id: "front-modulaire-arithmetique",
    topicId: "guerre",
    requiredTopicIds: ["analyse-modulaire", "calcul-arithmetique"],
    requiredCounts: [3, 3],
    title: "Front Modulaire & Arithmétique",
    difficulty: 3,
    sourceNote: "Combine 05_analyse_modulaire.md (filtrer les premiers) et 03_calcul_arithmetique.md (factorielle)",
    briefing:
      "Écris la fonction factorielle_nb_premiers(t) qui compte le nombre " +
      "d'éléments premiers du tableau t, puis renvoie la factorielle de ce " +
      "nombre.",
    constraints: ["2 ≤ len(t) ≤ 15"],
    example: { input: "t = [10, 2, 18, 7, 43, 10]", output: "6" },
    functionName: "factorielle_nb_premiers",
    starterCode: `def factorielle_nb_premiers(t):
    # 1. Compte les elements premiers de t.
    # 2. Renvoie la factorielle de ce nombre.
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i < n and n % i != 0:
        i = i + 1
    return i == n


def factorielle(n):
    f = 1
    for i in range(1, n + 1):
        f = f * i
    return f


def factorielle_nb_premiers(t):
    nb = 0
    for v in t:
        if est_premier(v):
            nb = nb + 1
    return factorielle(nb)
`,
    fixedCases: [{ description: "Exemple (3 premiers : 2, 7, 43 → 3! = 6)", args: [[10, 2, 18, 7, 43, 10]] }],
    randomCase: () => {
      const n = 4 + Math.floor(Math.random() * 6);
      return [Array.from({ length: n }, () => Math.floor(Math.random() * 50) + 2)];
    },
  },
  {
    id: "front-optimisation-approximation",
    topicId: "guerre",
    requiredTopicIds: ["optimisation", "approximation"],
    requiredCounts: [3, 3],
    title: "Front Optimisation & Approximation",
    difficulty: 3,
    sourceNote: "Combine 06_optimisation.md (Exercice 4, balayage) et 07_approximation.md (critère epsilon)",
    briefing:
      "L'aire du rectangle inscrit dans le triangle est A(x) = -2/3·x² + 2x. " +
      "Écris la fonction chercher_x_aire(cible, pas) qui part de x = 0, " +
      "l'augmente par pas de \"pas\" tant que A(x) < cible et x < 3, puis " +
      "renvoie la valeur de x obtenue (valeur approchée de la solution).",
    constraints: ["0 < cible ≤ 1.5", "0 < pas < 0.5"],
    example: { input: "cible = 1, pas = 0.1", output: "0.7" },
    functionName: "chercher_x_aire",
    tolerance: 1e-6,
    starterCode: `def chercher_x_aire(cible, pas):
    # Balaye x par pas de "pas" jusqu'a A(x) >= cible ou x >= 3.
    pass
`,
    referenceSolution: `def aire_rectangle(x):
    return (-2 / 3) * x * x + 2 * x


def chercher_x_aire(cible, pas):
    x = 0
    a = 0
    while a < cible and x < 3:
        x = x + pas
        a = aire_rectangle(x)
    return x
`,
    fixedCases: [{ description: "Exemple (cible = 1, pas = 0.1)", args: [1, 0.1] }],
    randomCaseCount: 2,
    randomCase: () => [Number((0.5 + Math.random()).toFixed(2)), 0.1],
  },
  {
    id: "front-enregistrements-tri",
    topicId: "guerre",
    requiredTopicIds: ["enregistrements", "tri"],
    requiredCounts: [3, 3],
    title: "Front Enregistrements & Tri",
    difficulty: 3,
    sourceNote: "Combine 04_enregistrements.md (RECTANGLE) et 01_tri.md (tri par sélection)",
    briefing:
      "rectangles est une liste d'enregistrements avec les champs " +
      '"longueur" et "largeur". Écris la fonction ' +
      "surfaces_triees_decroissant(rectangles) qui calcule la surface de " +
      "chaque rectangle puis renvoie la liste de ces surfaces triée par " +
      "ordre décroissant.",
    constraints: ["1 ≤ len(rectangles) ≤ 20"],
    example: {
      input: 'rectangles = [{"longueur": 5, "largeur": 3}, {"longueur": 2, "largeur": 2}]',
      output: "[15, 4]",
    },
    functionName: "surfaces_triees_decroissant",
    tolerance: 1e-6,
    starterCode: `def surfaces_triees_decroissant(rectangles):
    # 1. Calcule la surface de chaque rectangle.
    # 2. Renvoie les surfaces triees par ordre decroissant.
    pass
`,
    referenceSolution: `def surface(rectangle):
    return rectangle["longueur"] * rectangle["largeur"]


def surfaces_triees_decroissant(rectangles):
    surfaces = [surface(r) for r in rectangles]
    n = len(surfaces)
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if surfaces[j] > surfaces[maxi]:
                maxi = j
        surfaces[i], surfaces[maxi] = surfaces[maxi], surfaces[i]
    return surfaces
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [[{ longueur: 5, largeur: 3 }, { longueur: 2, largeur: 2 }]],
      },
    ],
    randomCase: () => {
      const n = 2 + Math.floor(Math.random() * 4);
      return [
        Array.from({ length: n }, () => ({
          longueur: Number((Math.random() * 20 + 1).toFixed(2)),
          largeur: Number((Math.random() * 20 + 1).toFixed(2)),
        })),
      ];
    },
  },
  {
    id: "front-recherche-tableaux2d",
    topicId: "guerre",
    requiredTopicIds: ["recherche", "tableaux-2d"],
    requiredCounts: [3, 3],
    title: "Front Recherche & Tableaux 2D",
    difficulty: 3,
    sourceNote: "Combine 02_recherche.md (dichotomie) et 09_tableaux_2d.md (Exercice 8, Pythagore)",
    briefing:
      "matrice est une liste de lignes, chacune triée par ordre croissant. " +
      "Écris la fonction existe_dans_matrice(matrice, val) qui recherche " +
      "val dans chaque ligne par dichotomie et renvoie True dès qu'elle est " +
      "trouvée, False si elle n'existe dans aucune ligne.",
    constraints: ["1 ≤ len(matrice) ≤ 10", "chaque ligne est triée par ordre croissant"],
    example: { input: "matrice = [[1, 2, 3], [4, 5, 6]], val = 5", output: "True" },
    functionName: "existe_dans_matrice",
    starterCode: `def existe_dans_matrice(matrice, val):
    # Recherche val dans chaque ligne de la matrice (triee) par dichotomie.
    pass
`,
    referenceSolution: `def recherche_ligne(ligne, val):
    deb = 0
    fin = len(ligne) - 1
    while deb <= fin:
        m = (deb + fin) // 2
        if ligne[m] == val:
            return True
        elif ligne[m] < val:
            deb = m + 1
        else:
            fin = m - 1
    return False


def existe_dans_matrice(matrice, val):
    for ligne in matrice:
        if recherche_ligne(ligne, val):
            return True
    return False
`,
    fixedCases: [
      { description: "Présent", args: [[[1, 2, 3], [4, 5, 6]], 5] },
      { description: "Absent", args: [[[1, 2, 3], [4, 5, 6]], 9] },
    ],
    randomCase: () => {
      const n = 2 + Math.floor(Math.random() * 3);
      const m = 3 + Math.floor(Math.random() * 3);
      const matrice = Array.from({ length: n }, (_, i) =>
        Array.from({ length: m }, (_, j) => i * 10 + j * 2 + 1).sort((a, b) => a - b),
      );
      const val = Math.random() < 0.5 ? matrice[0][0] : 500;
      return [matrice, val];
    },
  },
  {
    id: "front-proprietes-modulaire",
    topicId: "guerre",
    requiredTopicIds: ["proprietes-numeriques", "analyse-modulaire"],
    requiredCounts: [3, 3],
    title: "Front Propriétés & Modulaire",
    difficulty: 3,
    sourceNote: "Combine 10_...md (k-parfait) et 05_analyse_modulaire.md (filtrage de tableau)",
    briefing:
      "Écris la fonction compter_k_parfaits(t, k) qui renvoie la liste des " +
      "éléments de t qui sont k-parfaits (la somme de leurs diviseurs " +
      "positifs vaut k fois leur valeur), dans l'ordre d'origine.",
    constraints: ["1 ≤ len(t) ≤ 15", "1 ≤ k ≤ 5"],
    example: { input: "t = [28, 10, 120, 496], k = 2", output: "[28, 496]" },
    functionName: "compter_k_parfaits",
    starterCode: `def compter_k_parfaits(t, k):
    # Renvoie les elements de t qui sont k-parfaits.
    pass
`,
    referenceSolution: `def somme_div(p):
    s = 0
    for d in range(1, p + 1):
        if p % d == 0:
            s = s + d
    return s


def est_k_parfait(p, k):
    return somme_div(p) == k * p


def compter_k_parfaits(t, k):
    return [v for v in t if est_k_parfait(v, k)]
`,
    fixedCases: [{ description: "Exemple (28 et 496 sont 2-parfaits)", args: [[28, 10, 120, 496], 2] }],
    randomCase: () => {
      const n = 3 + Math.floor(Math.random() * 5);
      const pool = [6, 28, 120, 496, 10, 12, 20, 100];
      return [
        Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]),
        1 + Math.floor(Math.random() * 3),
      ];
    },
  },
  {
    id: "front-recherche-proprietes",
    topicId: "guerre",
    requiredTopicIds: ["recherche", "proprietes-numeriques"],
    requiredCounts: [3, 3],
    title: "Front Recherche & Propriétés",
    difficulty: 3,
    sourceNote: "Combine 02_recherche.md (recherche séquentielle) et 10_...md (k-parfait)",
    briefing:
      "Écris la fonction indice_premier_k_parfait(t, k) qui parcourt t et " +
      "renvoie l'indice du premier élément k-parfait rencontré, ou -1 s'il " +
      "n'y en a aucun.",
    constraints: ["1 ≤ len(t) ≤ 15", "1 ≤ k ≤ 5"],
    example: { input: "t = [10, 28, 120], k = 2", output: "1" },
    functionName: "indice_premier_k_parfait",
    starterCode: `def indice_premier_k_parfait(t, k):
    # Renvoie l'indice du premier element k-parfait de t, ou -1.
    pass
`,
    referenceSolution: `def somme_div(p):
    s = 0
    for d in range(1, p + 1):
        if p % d == 0:
            s = s + d
    return s


def est_k_parfait(p, k):
    return somme_div(p) == k * p


def indice_premier_k_parfait(t, k):
    for i in range(len(t)):
        if est_k_parfait(t[i], k):
            return i
    return -1
`,
    fixedCases: [
      { description: "Exemple (28 à l'indice 1)", args: [[10, 28, 120], 2] },
      { description: "Aucun k-parfait", args: [[10, 11, 12], 2] },
    ],
    randomCase: () => {
      const n = 3 + Math.floor(Math.random() * 5);
      const pool = [6, 28, 120, 496, 10, 12, 20, 100];
      return [
        Array.from({ length: n }, () => pool[Math.floor(Math.random() * pool.length)]),
        1 + Math.floor(Math.random() * 3),
      ];
    },
  },
];

export function getWar(warId: string): War | undefined {
  return wars.find((war) => war.id === warId);
}

export function isWarUnlocked(war: War, clearedByTopic: Record<string, number>): boolean {
  return war.requiredTopicIds.every(
    (topicId, i) => (clearedByTopic[topicId] ?? 0) >= war.requiredCounts[i],
  );
}
