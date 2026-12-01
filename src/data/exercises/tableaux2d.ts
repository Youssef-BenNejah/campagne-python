import { randomInt } from "../../lib/random";
import type { Exercise } from "./types";

export const tableaux2dExercises: Exercise[] = [
  {
    id: "diagonale-principale",
    topicId: "tableaux-2d",
    title: "La diagonale principale",
    difficulty: 1,
    sourceNote: "Adapté de 09_tableaux_2d.md — diagonale_principale",
    briefing:
      "matrice est une matrice carrée n×n (liste de listes). Écris la fonction " +
      "diagonale_principale(matrice) qui renvoie la somme des éléments de sa " +
      "diagonale principale (matrice[i][i]).",
    constraints: ["2 ≤ n ≤ 10", "matrice est carrée (n lignes, n colonnes)"],
    example: {
      input: "matrice = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]",
      output: "15",
    },
    functionName: "diagonale_principale",
    starterCode: `def diagonale_principale(matrice):
    # Renvoie la somme de la diagonale principale.
    pass
`,
    referenceSolution: `def diagonale_principale(matrice):
    s = 0
    for i in range(len(matrice)):
        s = s + matrice[i][i]
    return s
`,
    fixedCases: [
      { description: "Matrice magique du cours", args: [[[2, 7, 6], [9, 5, 1], [4, 3, 8]]] },
    ],
    randomCase: () => {
      const n = randomInt(2, 6);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(-20, 20)),
      );
      return [matrice];
    },
  },
  {
    id: "diagonale-secondaire",
    topicId: "tableaux-2d",
    title: "La diagonale secondaire",
    difficulty: 1,
    sourceNote: "Adapté de 09_tableaux_2d.md — diagonale_secondaire",
    briefing:
      "matrice est une matrice carrée n×n. Écris la fonction " +
      "diagonale_secondaire(matrice) qui renvoie la somme des éléments de sa " +
      "diagonale secondaire (matrice[i][n-1-i]).",
    constraints: ["2 ≤ n ≤ 10"],
    example: {
      input: "matrice = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]",
      output: "15",
    },
    functionName: "diagonale_secondaire",
    starterCode: `def diagonale_secondaire(matrice):
    # Renvoie la somme de la diagonale secondaire.
    pass
`,
    referenceSolution: `def diagonale_secondaire(matrice):
    n = len(matrice)
    s = 0
    for i in range(n):
        s = s + matrice[i][n - 1 - i]
    return s
`,
    fixedCases: [
      { description: "Matrice magique du cours", args: [[[2, 7, 6], [9, 5, 1], [4, 3, 8]]] },
    ],
    randomCase: () => {
      const n = randomInt(2, 6);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(-20, 20)),
      );
      return [matrice];
    },
  },
  {
    id: "matrice-symetrique",
    topicId: "tableaux-2d",
    title: "Une matrice symétrique ?",
    difficulty: 2,
    sourceNote: "Adapté de 09_tableaux_2d.md — est_symetrique",
    briefing:
      "matrice est une matrice carrée n×n. Écris la fonction " +
      "est_symetrique(matrice) qui renvoie True si matrice[i][j] == matrice[j][i] " +
      "pour tous i, j, False sinon.",
    constraints: ["2 ≤ n ≤ 8"],
    example: {
      input: "matrice = [[1, 2, 3], [2, 5, 6], [3, 6, 9]]",
      output: "True",
    },
    functionName: "est_symetrique",
    starterCode: `def est_symetrique(matrice):
    # Renvoie True si la matrice est symetrique, False sinon.
    pass
`,
    referenceSolution: `def est_symetrique(matrice):
    n = len(matrice)
    for i in range(n):
        for j in range(n):
            if matrice[i][j] != matrice[j][i]:
                return False
    return True
`,
    fixedCases: [
      { description: "Symétrique", args: [[[1, 2, 3], [2, 5, 6], [3, 6, 9]]] },
      { description: "Non symétrique", args: [[[1, 2], [3, 4]]] },
    ],
    randomCase: () => {
      const n = randomInt(2, 5);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(-10, 10)),
      );
      if (Math.random() < 0.5) {
        for (let i = 0; i < n; i++) {
          for (let j = 0; j < i; j++) {
            matrice[j][i] = matrice[i][j];
          }
        }
      }
      return [matrice];
    },
  },
  {
    id: "matrice-somme-totale",
    topicId: "tableaux-2d",
    title: "La somme de la matrice",
    difficulty: 1,
    sourceNote: "Adapté de 09_tableaux_2d.md — Somme_Matrice",
    briefing:
      "matrice est une liste de lignes (n lignes, m colonnes). Écris la " +
      "fonction somme_matrice(matrice) qui renvoie la somme de tous ses " +
      "éléments.",
    constraints: ["1 ≤ n, m ≤ 10"],
    example: { input: "matrice = [[1, 2], [3, 4]]", output: "10" },
    functionName: "somme_matrice",
    starterCode: `def somme_matrice(matrice):
    # Renvoie la somme de tous les elements de la matrice.
    pass
`,
    referenceSolution: `def somme_matrice(matrice):
    s = 0
    for ligne in matrice:
        for v in ligne:
            s = s + v
    return s
`,
    fixedCases: [{ description: "Exemple", args: [[[1, 2], [3, 4]]] }],
    randomCase: () => {
      const n = randomInt(1, 6);
      const m = randomInt(1, 6);
      return [Array.from({ length: n }, () => Array.from({ length: m }, () => randomInt(-20, 20)))];
    },
  },
  {
    id: "matrice-des-carres",
    topicId: "tableaux-2d",
    title: "La matrice des carrés",
    difficulty: 1,
    sourceNote: "Adapté de 09_tableaux_2d.md — Exercice 3 (Matrice_Carres)",
    briefing:
      "Écris la fonction matrice_carres(matrice) qui renvoie une nouvelle " +
      "matrice où chaque élément est le carré de l'élément correspondant.",
    constraints: ["1 ≤ n, m ≤ 10"],
    example: { input: "matrice = [[1, 2, 3], [4, 5, 6]]", output: "[[1, 4, 9], [16, 25, 36]]" },
    functionName: "matrice_carres",
    starterCode: `def matrice_carres(matrice):
    # Renvoie une nouvelle matrice contenant les carres des elements.
    pass
`,
    referenceSolution: `def matrice_carres(matrice):
    return [[v * v for v in ligne] for ligne in matrice]
`,
    fixedCases: [{ description: "Exemple du cours", args: [[[1, 2, 3], [4, 5, 6]]] }],
    randomCase: () => {
      const n = randomInt(1, 5);
      const m = randomInt(1, 5);
      return [Array.from({ length: n }, () => Array.from({ length: m }, () => randomInt(-10, 10)))];
    },
  },
  {
    id: "matrice-magique",
    topicId: "tableaux-2d",
    title: "Une matrice magique ?",
    difficulty: 3,
    sourceNote: "Adapté de 09_tableaux_2d.md — Exercice 5 (Est_Magique)",
    briefing:
      "matrice est une matrice carrée n×n. Elle est dite magique si la " +
      "somme de chaque ligne, de chaque colonne et des deux diagonales sont " +
      "toutes égales. Écris la fonction est_magique(matrice) qui renvoie " +
      "True ou False.",
    constraints: ["2 ≤ n ≤ 8"],
    example: { input: "matrice = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]", output: "True" },
    functionName: "est_magique",
    starterCode: `def est_magique(matrice):
    # Renvoie True si la matrice est magique, False sinon.
    pass
`,
    referenceSolution: `def est_magique(matrice):
    n = len(matrice)
    ref = sum(matrice[0])
    for i in range(n):
        if sum(matrice[i]) != ref:
            return False
    for j in range(n):
        s = 0
        for i in range(n):
            s = s + matrice[i][j]
        if s != ref:
            return False
    s = 0
    for i in range(n):
        s = s + matrice[i][i]
    if s != ref:
        return False
    s = 0
    for i in range(n):
        s = s + matrice[i][n - 1 - i]
    if s != ref:
        return False
    return True
`,
    fixedCases: [
      { description: "Matrice magique du cours", args: [[[2, 7, 6], [9, 5, 1], [4, 3, 8]]] },
      { description: "Non magique", args: [[[1, 2], [3, 4]]] },
    ],
    randomCase: () => {
      if (Math.random() < 0.5) {
        return [[[2, 7, 6], [9, 5, 1], [4, 3, 8]]];
      }
      const n = randomInt(2, 4);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(-10, 10)),
      );
      return [matrice];
    },
  },
  {
    id: "matrice-somme-bordure",
    topicId: "tableaux-2d",
    title: "La somme de la bordure",
    difficulty: 2,
    sourceNote: "Adapté de 09_tableaux_2d.md — Exercice 7 (Somme_Bordure)",
    briefing:
      "matrice est une matrice carrée n×n. La bordure est formée de la " +
      "1ère ligne, de la dernière ligne, de la 1ère colonne et de la " +
      "dernière colonne. Écris la fonction somme_bordure(matrice) qui " +
      "renvoie la somme des éléments de la bordure (sans compter deux fois " +
      "les coins).",
    constraints: ["2 ≤ n ≤ 10"],
    example: {
      input: "matrice 5×5 contenant 1..25 dans l'ordre",
      output: "208",
    },
    functionName: "somme_bordure",
    starterCode: `def somme_bordure(matrice):
    # Renvoie la somme des elements de la bordure (sans doublon sur les coins).
    pass
`,
    referenceSolution: `def somme_bordure(matrice):
    n = len(matrice)
    s = 0
    for j in range(n):
        s = s + matrice[0][j] + matrice[n - 1][j]
    for i in range(1, n - 1):
        s = s + matrice[i][0] + matrice[i][n - 1]
    return s
`,
    fixedCases: [
      {
        description: "Matrice 5×5 (1 à 25)",
        args: [
          Array.from({ length: 5 }, (_, i) =>
            Array.from({ length: 5 }, (_, j) => i * 5 + j + 1),
          ),
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 6);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(-20, 20)),
      );
      return [matrice];
    },
  },
  {
    id: "matrice-transposee",
    topicId: "tableaux-2d",
    title: "La transposée",
    difficulty: 2,
    sourceNote: "Adapté de 09_tableaux_2d.md — III, module transposee",
    briefing:
      "matrice a n lignes et m colonnes. Écris la fonction " +
      "transposee(matrice) qui renvoie sa transposée (m lignes, n colonnes, " +
      "avec transposee[j][i] = matrice[i][j]).",
    constraints: ["1 ≤ n, m ≤ 10"],
    example: { input: "matrice = [[1, 2, 3], [4, 5, 6]]", output: "[[1, 4], [2, 5], [3, 6]]" },
    functionName: "transposee",
    starterCode: `def transposee(matrice):
    # Renvoie la transposee de la matrice.
    pass
`,
    referenceSolution: `def transposee(matrice):
    n = len(matrice)
    m = len(matrice[0])
    return [[matrice[i][j] for i in range(n)] for j in range(m)]
`,
    fixedCases: [{ description: "Exemple", args: [[[1, 2, 3], [4, 5, 6]]] }],
    randomCase: () => {
      const n = randomInt(1, 5);
      const m = randomInt(1, 5);
      return [Array.from({ length: n }, () => Array.from({ length: m }, () => randomInt(-10, 10)))];
    },
  },
];
