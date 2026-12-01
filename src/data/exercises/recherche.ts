import { FIRST_NAMES, randomInt, randomSortedInts, shuffledSample } from "../../lib/random";
import type { Exercise } from "./types";

export const rechercheExercises: Exercise[] = [
  {
    id: "recherche-dichotomique",
    topicId: "recherche",
    title: "Retrouver la position par dichotomie",
    difficulty: 1,
    sourceNote: "Adapté de 02_recherche.md — fonction dicho (document_25077 (5).pdf)",
    briefing:
      "t est un tableau d'entiers trié par ordre croissant. Écris la fonction " +
      "dicho(t, x) qui renvoie l'indice de x dans t par recherche dichotomique, " +
      "ou -1 si x n'est pas présent.",
    constraints: [
      "5 ≤ len(t) ≤ 20",
      "t est strictement croissant",
      "Le résultat doit utiliser la dichotomie, pas un simple parcours.",
    ],
    example: {
      input: "t = [2, 4, 5, 7, 8, 10, 13, 15, 16]\nx = 7",
      output: "3",
    },
    functionName: "dicho",
    starterCode: `def dicho(t, x):
    # Renvoie l'indice de x dans t (trie croissant), ou -1 si absent.
    pass
`,
    referenceSolution: `def dicho(t, x):
    deb = 0
    fin = len(t) - 1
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
      {
        description: "Exemple du cours (élément présent)",
        args: [[2, 4, 5, 7, 8, 10, 13, 15, 16], 7],
      },
      {
        description: "Élément absent",
        args: [[2, 4, 5, 7, 8, 10, 13, 15, 16], 11],
      },
    ],
    randomCase: () => {
      const n = randomInt(6, 15);
      const t = randomSortedInts(n, 1, 100);
      const searchExisting = Math.random() < 0.5;
      const x = searchExisting ? t[randomInt(0, n - 1)] : randomInt(101, 200);
      return [t, x];
    },
  },
  {
    id: "recherche-sequentielle-bool",
    topicId: "recherche",
    title: "Présent ou absent ?",
    difficulty: 1,
    sourceNote: "Adapté de 02_recherche.md — fonction RechSeq",
    briefing:
      "t n'est pas forcément trié. Écris la fonction est_present(t, x) qui " +
      "parcourt t et renvoie True si x s'y trouve, False sinon.",
    constraints: ["1 ≤ len(t) ≤ 30"],
    example: { input: "t = [4, 9, 2, 7], x = 2", output: "True" },
    functionName: "est_present",
    starterCode: `def est_present(t, x):
    # Renvoie True si x est dans t, False sinon.
    pass
`,
    referenceSolution: `def est_present(t, x):
    for valeur in t:
        if valeur == x:
            return True
    return False
`,
    fixedCases: [
      { description: "Présent", args: [[4, 9, 2, 7], 2] },
      { description: "Absent", args: [[4, 9, 2, 7], 5] },
    ],
    randomCase: () => {
      const n = randomInt(3, 12);
      const t = Array.from({ length: n }, () => randomInt(1, 50));
      const x = Math.random() < 0.5 ? t[randomInt(0, n - 1)] : randomInt(51, 100);
      return [t, x];
    },
  },
  {
    id: "recherche-sequentielle-position",
    topicId: "recherche",
    title: "À quel rang ?",
    difficulty: 1,
    sourceNote: "Adapté de 02_recherche.md — IV, correction « rechercher »",
    briefing:
      "t n'est pas forcément trié. Écris la fonction position(t, x) qui renvoie " +
      "l'indice de la première occurrence de x dans t, ou -1 si x est absent.",
    constraints: ["1 ≤ len(t) ≤ 30"],
    example: { input: "t = [4, 9, 2, 7], x = 7", output: "3" },
    functionName: "position",
    starterCode: `def position(t, x):
    # Renvoie l'indice de x dans t, ou -1 si absent.
    pass
`,
    referenceSolution: `def position(t, x):
    for i in range(len(t)):
        if t[i] == x:
            return i
    return -1
`,
    fixedCases: [{ description: "Exemple", args: [[4, 9, 2, 7], 7] }],
    randomCase: () => {
      const n = randomInt(3, 12);
      const t = Array.from({ length: n }, () => randomInt(1, 50));
      const x = Math.random() < 0.5 ? t[randomInt(0, n - 1)] : randomInt(51, 100);
      return [t, x];
    },
  },
  {
    id: "recherche-compte-occurrences",
    topicId: "recherche",
    title: "Combien de fois ?",
    difficulty: 1,
    sourceNote: "Adapté de 02_recherche.md — II, recherche séquentielle (variante comptage)",
    briefing:
      "t n'est pas forcément trié. Écris la fonction compte_occurrences(t, x) " +
      "qui parcourt t et renvoie le nombre de fois où x y apparaît.",
    constraints: ["1 ≤ len(t) ≤ 40"],
    example: { input: "t = [1, 2, 2, 3, 2], x = 2", output: "3" },
    functionName: "compte_occurrences",
    starterCode: `def compte_occurrences(t, x):
    # Renvoie le nombre d'occurrences de x dans t.
    pass
`,
    referenceSolution: `def compte_occurrences(t, x):
    c = 0
    for v in t:
        if v == x:
            c = c + 1
    return c
`,
    fixedCases: [{ description: "Exemple", args: [[1, 2, 2, 3, 2], 2] }],
    randomCase: () => {
      const n = randomInt(5, 20);
      const t = Array.from({ length: n }, () => randomInt(1, 6));
      return [t, randomInt(1, 6)];
    },
  },
  {
    id: "recherche-position-insertion",
    topicId: "recherche",
    title: "Où l'insérer ?",
    difficulty: 2,
    sourceNote: "Adapté de 02_recherche.md — III, recherche dichotomique (variante insertion)",
    briefing:
      "t est un tableau trié par ordre croissant. Écris la fonction " +
      "position_insertion(t, x) qui renvoie, par dichotomie, l'indice où " +
      "x devrait être inséré pour que t reste trié (le plus petit indice i " +
      "tel que t[i] ≥ x, ou len(t) si x est plus grand que tout le monde).",
    constraints: ["1 ≤ len(t) ≤ 30", "t est trié par ordre croissant"],
    example: { input: "t = [2, 4, 5, 7, 8, 10], x = 6", output: "3" },
    functionName: "position_insertion",
    starterCode: `def position_insertion(t, x):
    # Renvoie l'indice d'insertion de x dans t (dichotomie), t restant trie.
    pass
`,
    referenceSolution: `def position_insertion(t, x):
    deb = 0
    fin = len(t) - 1
    while deb <= fin:
        m = (deb + fin) // 2
        if t[m] < x:
            deb = m + 1
        else:
            fin = m - 1
    return deb
`,
    fixedCases: [
      { description: "Exemple du cours", args: [[2, 4, 5, 7, 8, 10], 6] },
      { description: "Plus grand que tout", args: [[2, 4, 5, 7, 8, 10], 20] },
    ],
    randomCase: () => {
      const n = randomInt(5, 15);
      const t = randomSortedInts(n, 1, 100);
      return [t, randomInt(0, 101)];
    },
  },
  {
    id: "recherche-premier-dernier",
    topicId: "recherche",
    title: "Première et dernière occurrence",
    difficulty: 2,
    sourceNote: "Adapté de 02_recherche.md — II, recherche séquentielle (variante bornes)",
    briefing:
      "t n'est pas forcément trié et peut contenir des doublons. Écris la " +
      "fonction premier_dernier(t, x) qui renvoie un couple (premier, dernier) " +
      "donnant l'indice de la première et de la dernière occurrence de x dans " +
      "t, ou (-1, -1) si x est absent.",
    constraints: ["1 ≤ len(t) ≤ 30"],
    example: { input: "t = [4, 9, 2, 9, 7, 9], x = 9", output: "(1, 5)" },
    functionName: "premier_dernier",
    starterCode: `def premier_dernier(t, x):
    # Renvoie (indice_premiere_occurrence, indice_derniere_occurrence) ou (-1, -1).
    pass
`,
    referenceSolution: `def premier_dernier(t, x):
    premier = -1
    dernier = -1
    for i in range(len(t)):
        if t[i] == x:
            if premier == -1:
                premier = i
            dernier = i
    return (premier, dernier)
`,
    fixedCases: [
      { description: "Exemple du cours", args: [[4, 9, 2, 9, 7, 9], 9] },
      { description: "Absent", args: [[4, 9, 2, 9, 7, 9], 100] },
    ],
    randomCase: () => {
      const n = randomInt(5, 15);
      const t = Array.from({ length: n }, () => randomInt(1, 8));
      return [t, randomInt(1, 8)];
    },
  },
  {
    id: "recherche-score-par-nom",
    topicId: "recherche",
    title: "Le score d'un joueur",
    difficulty: 1,
    sourceNote: "Adapté de 02_recherche.md — II, recherche séquentielle sur tableaux parallèles",
    briefing:
      "noms et scores sont deux tableaux parallèles (le score de noms[i] est " +
      "scores[i]). Écris la fonction score_de(noms, scores, nom) qui renvoie " +
      "le score associé à nom, ou -1 si ce nom n'est pas dans noms.",
    constraints: ["1 ≤ len(noms) ≤ 30", "noms et scores ont la même longueur"],
    example: {
      input: 'noms = ["Ali", "Rim"], scores = [12, 16], nom = "Rim"',
      output: "16",
    },
    functionName: "score_de",
    starterCode: `def score_de(noms, scores, nom):
    # Renvoie le score associe a nom, ou -1 si absent.
    pass
`,
    referenceSolution: `def score_de(noms, scores, nom):
    for i in range(len(noms)):
        if noms[i] == nom:
            return scores[i]
    return -1
`,
    fixedCases: [
      { description: "Présent", args: [["Ali", "Rim"], [12, 16], "Rim"] },
      { description: "Absent", args: [["Ali", "Rim"], [12, 16], "Omar"] },
    ],
    randomCase: () => {
      const n = randomInt(3, 8);
      const noms = shuffledSample(FIRST_NAMES, n);
      const scores = noms.map(() => randomInt(0, 20));
      const chercheExistant = Math.random() < 0.5;
      const nom = chercheExistant ? noms[randomInt(0, n - 1)] : "Zzz";
      return [noms, scores, nom];
    },
  },
  {
    id: "recherche-element-majoritaire",
    topicId: "recherche",
    title: "L'élément le plus fréquent",
    difficulty: 2,
    sourceNote: "Adapté de 02_recherche.md — II, recherche séquentielle (variante fréquence)",
    briefing:
      "t est un tableau non vide. Écris la fonction element_majoritaire(t) " +
      "qui renvoie l'élément apparaissant le plus souvent dans t (le premier " +
      "rencontré en cas d'égalité).",
    constraints: ["1 ≤ len(t) ≤ 30"],
    example: { input: "t = [1, 2, 2, 3, 2, 4]", output: "2" },
    functionName: "element_majoritaire",
    starterCode: `def element_majoritaire(t):
    # Renvoie l'element le plus frequent de t.
    pass
`,
    referenceSolution: `def compte(t, x):
    c = 0
    for v in t:
        if v == x:
            c = c + 1
    return c


def element_majoritaire(t):
    meilleur = t[0]
    meilleur_c = compte(t, t[0])
    for v in t:
        c = compte(t, v)
        if c > meilleur_c:
            meilleur = v
            meilleur_c = c
    return meilleur
`,
    fixedCases: [{ description: "Exemple", args: [[1, 2, 2, 3, 2, 4]] }],
    randomCase: () => {
      const n = randomInt(5, 15);
      const t = Array.from({ length: n }, () => randomInt(1, 5));
      return [t];
    },
  },
];
