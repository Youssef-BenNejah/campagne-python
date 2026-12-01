import { randomInt } from "../../lib/random";
import type { Exercise } from "./types";

export const calculArithmetiqueExercises: Exercise[] = [
  {
    id: "pgcd-euclide",
    topicId: "calcul-arithmetique",
    title: "Le PGCD par la méthode d'Euclide",
    difficulty: 1,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction PGCD (document_25077 (13).pdf)",
    briefing:
      "Écris la fonction pgcd(a, b) qui calcule le plus grand commun diviseur " +
      "de deux entiers strictement positifs par la méthode d'Euclide : " +
      "PGCD(a, b) = PGCD(b, a mod b), jusqu'à ce que b vaille 0.",
    constraints: ["1 ≤ a, b ≤ 10000", "a et b sont strictement positifs"],
    example: { input: "a = 15, b = 27", output: "3" },
    functionName: "pgcd",
    starterCode: `def pgcd(a, b):
    # Renvoie le PGCD de a et b (methode d'Euclide).
    pass
`,
    referenceSolution: `def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
`,
    fixedCases: [
      { description: "Exemple du cours", args: [15, 27] },
      { description: "Un diviseur de l'autre", args: [12, 48] },
      { description: "Nombres premiers entre eux", args: [17, 25] },
    ],
    randomCase: () => [randomInt(1, 10000), randomInt(1, 10000)],
  },
  {
    id: "ppcm",
    topicId: "calcul-arithmetique",
    title: "Le plus petit commun multiple",
    difficulty: 1,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction PPCM",
    briefing:
      "Écris la fonction ppcm(a, b) qui calcule le plus petit commun multiple " +
      "de deux entiers strictement positifs, en cherchant le plus petit " +
      "multiple du plus grand des deux qui est aussi multiple du plus petit.",
    constraints: ["1 ≤ a, b ≤ 500"],
    example: { input: "a = 4, b = 6", output: "12" },
    functionName: "ppcm",
    starterCode: `def ppcm(a, b):
    # Renvoie le PPCM de a et b.
    pass
`,
    referenceSolution: `def ppcm(a, b):
    if a > b:
        maxi, mini = a, b
    else:
        maxi, mini = b, a
    multiple = maxi
    while multiple % mini != 0:
        multiple = multiple + maxi
    return multiple
`,
    fixedCases: [
      { description: "Exemple du cours", args: [4, 6] },
      { description: "a multiple de b", args: [12, 4] },
    ],
    randomCase: () => [randomInt(1, 500), randomInt(1, 500)],
  },
  {
    id: "est-premier",
    topicId: "calcul-arithmetique",
    title: "Nombre premier ou non",
    difficulty: 1,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction premier, méthode 2",
    briefing:
      "Écris la fonction est_premier(n) qui renvoie True si n (entier > 1) est " +
      "premier, False sinon, en cherchant un diviseur entre 2 et n-1.",
    constraints: ["2 ≤ n ≤ 10000"],
    example: { input: "n = 17", output: "True" },
    functionName: "est_premier",
    starterCode: `def est_premier(n):
    # Renvoie True si n est premier, False sinon.
    pass
`,
    referenceSolution: `def est_premier(n):
    i = 1
    res = True
    while res and i != n - 1:
        i = i + 1
        res = n % i != 0
    return res
`,
    fixedCases: [
      { description: "Premier", args: [17] },
      { description: "Non premier", args: [21] },
      { description: "Plus petit premier", args: [2] },
    ],
    randomCase: () => [randomInt(2, 10000)],
  },
  {
    id: "factorielle",
    topicId: "calcul-arithmetique",
    title: "La factorielle",
    difficulty: 1,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction Factorielle",
    briefing:
      "Écris la fonction factorielle(n) qui renvoie n! (le produit de tous " +
      "les entiers de 1 à n). Par convention, factorielle(0) = 1.",
    constraints: ["0 ≤ n ≤ 15"],
    example: { input: "n = 5", output: "120" },
    functionName: "factorielle",
    starterCode: `def factorielle(n):
    # Renvoie n! (produit de 1 a n).
    pass
`,
    referenceSolution: `def factorielle(n):
    f = 1
    for i in range(1, n + 1):
        f = f * i
    return f
`,
    fixedCases: [
      { description: "Exemple du cours", args: [5] },
      { description: "Cas de base", args: [0] },
    ],
    randomCase: () => [randomInt(0, 15)],
  },
  {
    id: "decomposition-facteurs-premiers",
    topicId: "calcul-arithmetique",
    title: "La décomposition en facteurs premiers",
    difficulty: 2,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — procédure FactPremier",
    briefing:
      "Écris la fonction facteurs_premiers(n) qui renvoie la liste des " +
      "facteurs premiers de n (avec répétition), dans l'ordre croissant, " +
      "tels que leur produit redonne n.",
    constraints: ["2 ≤ n ≤ 100000"],
    example: { input: "n = 360", output: "[2, 2, 2, 3, 3, 5]" },
    functionName: "facteurs_premiers",
    starterCode: `def facteurs_premiers(n):
    # Renvoie la liste des facteurs premiers de n, avec repetition.
    pass
`,
    referenceSolution: `def facteurs_premiers(n):
    i = 2
    fact = []
    while n != 1:
        if n % i == 0:
            n = n // i
            fact.append(i)
        else:
            i = i + 1
    return fact
`,
    fixedCases: [
      { description: "Exemple du cours", args: [360] },
      { description: "Nombre premier", args: [17] },
    ],
    randomCase: () => [randomInt(2, 100000)],
  },
  {
    id: "nombre-de-diviseurs",
    topicId: "calcul-arithmetique",
    title: "Compter les diviseurs",
    difficulty: 1,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction premier, Principe 1",
    briefing:
      "Écris la fonction nb_diviseurs(n) qui renvoie le nombre de diviseurs " +
      "positifs de n (y compris 1 et n lui-même).",
    constraints: ["1 ≤ n ≤ 10000"],
    example: { input: "n = 28", output: "6" },
    functionName: "nb_diviseurs",
    starterCode: `def nb_diviseurs(n):
    # Renvoie le nombre de diviseurs positifs de n.
    pass
`,
    referenceSolution: `def nb_diviseurs(n):
    nb = 0
    for i in range(1, n + 1):
        if n % i == 0:
            nb = nb + 1
    return nb
`,
    fixedCases: [
      { description: "Exemple (28 : 1,2,4,7,14,28)", args: [28] },
      { description: "Nombre premier", args: [17] },
    ],
    randomCase: () => [randomInt(1, 10000)],
  },
  {
    id: "produit-pgcd-ppcm",
    topicId: "calcul-arithmetique",
    title: "PGCD × PPCM",
    difficulty: 2,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonctions PGCD et PPCM combinées",
    briefing:
      "Écris la fonction produit_pgcd_ppcm(a, b) qui calcule le PGCD de a et " +
      "b (méthode d'Euclide) et leur PPCM, puis renvoie le produit des deux. " +
      "Propriété à vérifier : PGCD(a,b) × PPCM(a,b) = a × b.",
    constraints: ["1 ≤ a, b ≤ 1000"],
    example: { input: "a = 4, b = 6", output: "24" },
    functionName: "produit_pgcd_ppcm",
    starterCode: `def produit_pgcd_ppcm(a, b):
    # Renvoie PGCD(a, b) * PPCM(a, b).
    pass
`,
    referenceSolution: `def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def ppcm(a, b):
    if a > b:
        maxi, mini = a, b
    else:
        maxi, mini = b, a
    m = maxi
    while m % mini != 0:
        m = m + maxi
    return m


def produit_pgcd_ppcm(a, b):
    return pgcd(a, b) * ppcm(a, b)
`,
    fixedCases: [{ description: "Exemple (4 × 6 = 24)", args: [4, 6] }],
    randomCase: () => [randomInt(1, 1000), randomInt(1, 1000)],
  },
  {
    id: "somme-premiers-jusqu-a",
    topicId: "calcul-arithmetique",
    title: "La somme des nombres premiers",
    difficulty: 2,
    sourceNote: "Adapté de 03_calcul_arithmetique.md — fonction premier, méthode 2",
    briefing:
      "Écris la fonction somme_premiers(n) qui renvoie la somme de tous les " +
      "nombres premiers inférieurs ou égaux à n.",
    constraints: ["2 ≤ n ≤ 2000"],
    example: { input: "n = 10", output: "17" },
    functionName: "somme_premiers",
    starterCode: `def somme_premiers(n):
    # Renvoie la somme des nombres premiers <= n.
    pass
`,
    referenceSolution: `def est_premier(x):
    if x < 2:
        return False
    i = 2
    while i * i <= x and x % i != 0:
        i = i + 1
    return i * i > x


def somme_premiers(n):
    s = 0
    for i in range(2, n + 1):
        if est_premier(i):
            s = s + i
    return s
`,
    fixedCases: [{ description: "Exemple (2+3+5+7=17)", args: [10] }],
    randomCase: () => [randomInt(2, 2000)],
  },
];
