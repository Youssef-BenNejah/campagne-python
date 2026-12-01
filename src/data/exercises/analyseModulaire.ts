import { FIRST_NAMES, randomInt, shuffledSample } from "../../lib/random";
import type { Exercise } from "./types";

const LOWER_WORDS = ["ahmed", "mahdi", "salma", "zina", "omar", "nour"] as const;
const MIXED_STRINGS = ["1014", "A29", "5L79", "20", "7", "9B2"] as const;

export const analyseModulaireExercises: Exercise[] = [
  {
    id: "conversion-majuscules",
    topicId: "analyse-modulaire",
    title: "Tout en majuscules",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 1 (document_25077 (1).pdf)",
    briefing:
      "Écris la fonction convertir(mots) qui renvoie une nouvelle liste contenant " +
      "chaque chaîne de mots convertie en majuscules.",
    constraints: ["2 ≤ len(mots) ≤ 25"],
    example: {
      input: 'mots = ["Ahmed", "mahdi", "la1"]',
      output: '["AHMED", "MAHDI", "LA1"]',
    },
    functionName: "convertir",
    starterCode: `def convertir(mots):
    # Renvoie la liste des mots convertis en majuscules.
    pass
`,
    referenceSolution: `def convertir(mots):
    return [mot.upper() for mot in mots]
`,
    fixedCases: [
      { description: "Exemple du cours", args: [["Ahmed", "mahdi", "la1"]] },
    ],
    randomCase: () => {
      const n = randomInt(2, 6);
      return [shuffledSample(FIRST_NAMES, n).map((name) => name.toLowerCase())];
    },
  },
  {
    id: "somme-diviseurs-tableau",
    topicId: "analyse-modulaire",
    title: "La somme des diviseurs",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 2",
    briefing:
      "Écris la fonction sommes_diviseurs(t) qui renvoie une nouvelle liste où " +
      "chaque élément est remplacé par la somme de ses diviseurs (y compris 1 " +
      "et lui-même).",
    constraints: ["2 ≤ len(t) ≤ 10", "10 ≤ élément ≤ 99"],
    example: { input: "t = [6, 43, 5]", output: "[12, 44, 6]" },
    functionName: "sommes_diviseurs",
    starterCode: `def sommes_diviseurs(t):
    # Renvoie la liste des sommes de diviseurs de chaque element de t.
    pass
`,
    referenceSolution: `def somme_diviseurs(n):
    s = 0
    for d in range(1, n + 1):
        if n % d == 0:
            s = s + d
    return s


def sommes_diviseurs(t):
    return [somme_diviseurs(n) for n in t]
`,
    fixedCases: [{ description: "Exemple du cours", args: [[6, 43, 5]] }],
    randomCase: () => {
      const n = randomInt(2, 6);
      return [Array.from({ length: n }, () => randomInt(10, 99))];
    },
  },
  {
    id: "filtrer-premiers",
    topicId: "analyse-modulaire",
    title: "Ne garder que les nombres premiers",
    difficulty: 2,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 3",
    briefing:
      "Écris la fonction filtrer_premiers(t) qui renvoie une nouvelle liste " +
      "contenant uniquement les éléments premiers de t, dans l'ordre d'origine.",
    constraints: ["2 ≤ len(t) ≤ 10"],
    example: { input: "t = [10, 2, 18, 7, 43, 10]", output: "[2, 7, 43]" },
    functionName: "filtrer_premiers",
    starterCode: `def filtrer_premiers(t):
    # Renvoie les elements premiers de t, dans l'ordre.
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i < n and n % i != 0:
        i = i + 1
    return i == n


def filtrer_premiers(t):
    return [n for n in t if est_premier(n)]
`,
    fixedCases: [{ description: "Exemple du cours", args: [[10, 2, 18, 7, 43, 10]] }],
    randomCase: () => {
      const n = randomInt(3, 8);
      return [Array.from({ length: n }, () => randomInt(2, 50))];
    },
  },
  {
    id: "pair-ou-impair",
    topicId: "analyse-modulaire",
    title: "Pair ou impair",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 5, partie A",
    briefing:
      "Écris la fonction nature(n) qui renvoie la chaîne \"pair\" si n est " +
      "pair, \"impair\" sinon.",
    expectsLoop: false,
    constraints: ["n est un entier"],
    example: { input: "n = 7", output: '"impair"' },
    functionName: "nature",
    starterCode: `def nature(n):
    # Renvoie "pair" ou "impair".
    pass
`,
    referenceSolution: `def nature(n):
    if n % 2 == 0:
        return "pair"
    return "impair"
`,
    fixedCases: [
      { description: "Impair", args: [7] },
      { description: "Pair", args: [8] },
    ],
    randomCase: () => [randomInt(-100, 100)],
  },
  {
    id: "chaine-numerique",
    topicId: "analyse-modulaire",
    title: "Une chaîne de chiffres ?",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 5, partie D (estnum)",
    briefing:
      "Écris la fonction est_numerique(ch) qui renvoie True si ch est une " +
      "chaîne non vide composée uniquement de chiffres ('0' à '9'), False " +
      "sinon.",
    constraints: ["1 ≤ len(ch) ≤ 10"],
    example: { input: 'ch = "1014"', output: "True" },
    functionName: "est_numerique",
    starterCode: `def est_numerique(ch):
    # Renvoie True si ch ne contient que des chiffres, False sinon.
    pass
`,
    referenceSolution: `def est_numerique(ch):
    for c in ch:
        if not ("0" <= c <= "9"):
            return False
    return len(ch) > 0
`,
    fixedCases: [
      { description: "Numérique", args: ["1014"] },
      { description: "Non numérique", args: ["A29"] },
    ],
    randomCase: () => [MIXED_STRINGS[randomInt(0, MIXED_STRINGS.length - 1)]],
  },
  {
    id: "filtrer-chaines-numeriques",
    topicId: "analyse-modulaire",
    title: "Ne garder que les chiffres",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 5, partie E",
    briefing:
      "Écris la fonction chaines_numeriques(t) qui renvoie, dans l'ordre " +
      "d'origine, les chaînes de t composées uniquement de chiffres.",
    constraints: ["2 ≤ len(t) ≤ 20"],
    example: {
      input: 't = ["1014", "A29", "5L79", "20"]',
      output: '["1014", "20"]',
    },
    functionName: "chaines_numeriques",
    starterCode: `def chaines_numeriques(t):
    # Renvoie les chaines de t composees uniquement de chiffres.
    pass
`,
    referenceSolution: `def est_numerique(ch):
    for c in ch:
        if not ("0" <= c <= "9"):
            return False
    return len(ch) > 0


def chaines_numeriques(t):
    return [ch for ch in t if est_numerique(ch)]
`,
    fixedCases: [
      { description: "Exemple du cours", args: [["1014", "A29", "5L79", "20"]] },
    ],
    randomCase: () => {
      const n = randomInt(3, 6);
      return [Array.from({ length: n }, () => MIXED_STRINGS[randomInt(0, MIXED_STRINGS.length - 1)])];
    },
  },
  {
    id: "chaine-minuscule",
    topicId: "analyse-modulaire",
    title: "Tout en minuscules ?",
    difficulty: 1,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 5, partie F",
    briefing:
      "Écris la fonction est_minuscule(ch) qui renvoie True si ch est une " +
      "chaîne non vide composée uniquement de lettres minuscules ('a' à " +
      "'z'), False sinon.",
    constraints: ["1 ≤ len(ch) ≤ 15"],
    example: { input: 'ch = "salma"', output: "True" },
    functionName: "est_minuscule",
    starterCode: `def est_minuscule(ch):
    # Renvoie True si ch ne contient que des minuscules, False sinon.
    pass
`,
    referenceSolution: `def est_minuscule(ch):
    for c in ch:
        if not ("a" <= c <= "z"):
            return False
    return len(ch) > 0
`,
    fixedCases: [
      { description: "Minuscules", args: ["salma"] },
      { description: "Contient une majuscule", args: ["Salma"] },
    ],
    randomCase: () => {
      const mot = shuffledSample(LOWER_WORDS, 1)[0];
      return [Math.random() < 0.5 ? mot : mot[0].toUpperCase() + mot.slice(1)];
    },
  },
  {
    id: "echanger-et-chercher",
    topicId: "analyse-modulaire",
    title: "Permuter puis chercher",
    difficulty: 2,
    sourceNote: "Adapté de 05_analyse_modulaire.md — Exercice 4, parties C et D",
    briefing:
      "Écris la fonction echanger_et_chercher(t, i, j, e) qui renvoie un " +
      "couple (nouveau_tableau, present) : nouveau_tableau est une copie de " +
      "t avec les éléments d'indices i et j permutés, et present vaut True " +
      "si e se trouve dans ce nouveau tableau, False sinon.",
    constraints: ["2 ≤ len(t) ≤ 20", "0 ≤ i, j < len(t)"],
    example: {
      input: "t = [10, 12, 18, 17, 43, 10], i = 0, j = 2, e = 23",
      output: "([18, 12, 10, 17, 43, 10], False)",
    },
    functionName: "echanger_et_chercher",
    starterCode: `def echanger_et_chercher(t, i, j, e):
    # Permute t[i] et t[j] dans une copie de t, puis cherche e dedans.
    pass
`,
    referenceSolution: `def echanger_et_chercher(t, i, j, e):
    t = list(t)
    t[i], t[j] = t[j], t[i]
    present = False
    for v in t:
        if v == e:
            present = True
    return (t, present)
`,
    fixedCases: [
      { description: "Exemple du cours", args: [[10, 12, 18, 17, 43, 10], 0, 2, 23] },
    ],
    randomCase: () => {
      const n = randomInt(4, 10);
      const t = Array.from({ length: n }, () => randomInt(10, 99));
      const i = randomInt(0, n - 1);
      const j = randomInt(0, n - 1);
      const e = Math.random() < 0.5 ? t[randomInt(0, n - 1)] : randomInt(100, 200);
      return [t, i, j, e];
    },
  },
];
