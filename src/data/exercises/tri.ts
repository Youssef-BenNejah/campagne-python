import { FIRST_NAMES, randomFloat, randomInt, shuffledSample } from "../../lib/random";
import type { Exercise } from "./types";

function allPairs(n: number): string[] {
  const pairs: string[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      pairs.push(`${i}${j}`);
    }
  }
  return pairs;
}

export const triExercises: Exercise[] = [
  {
    id: "tri-classement-promo",
    topicId: "tri",
    title: "Le classement de la promo",
    difficulty: 1,
    sourceNote: "Adapté de 01_tri.md — Problème 1 (document_25077 (4).pdf)",
    briefing:
      "Deux listes parallèles contiennent les noms et les moyennes de N élèves. " +
      "Écris la fonction classer(noms, moyennes) qui renvoie la liste des noms " +
      "triée par moyenne décroissante.",
    constraints: [
      "3 ≤ N ≤ 50",
      "0 ≤ moyenne ≤ 20",
      "Les deux listes ont la même longueur et sont alignées par position.",
    ],
    example: {
      input:
        'noms = ["Ali", "Mohamed", "Meriem", "Sofienne"]\nmoyennes = [14, 13.5, 16, 16.25]',
      output: '["Sofienne", "Meriem", "Ali", "Mohamed"]',
    },
    functionName: "classer",
    starterCode: `def classer(noms, moyennes):
    # Renvoie la liste des noms triee par moyenne decroissante.
    pass
`,
    referenceSolution: `def classer(noms, moyennes):
    n = len(noms)
    noms = list(noms)
    moyennes = list(moyennes)
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if moyennes[j] > moyennes[maxi]:
                maxi = j
        moyennes[i], moyennes[maxi] = moyennes[maxi], moyennes[i]
        noms[i], noms[maxi] = noms[maxi], noms[i]
    return noms
`,
    fixedCases: [
      {
        description: "Exemple du cours (4 élèves)",
        args: [
          ["Ali", "Mohamed", "Meriem", "Sofienne"],
          [14, 13.5, 16, 16.25],
        ],
      },
    ],
    randomCase: () => {
      const n = 4 + Math.floor(Math.random() * 4);
      const names = shuffledSample(FIRST_NAMES, n);
      const grades = names.map(() => randomFloat(0, 20, 2));
      return [names, grades];
    },
  },
  {
    id: "tri-croissant",
    topicId: "tri",
    title: "Trier par ordre croissant",
    difficulty: 1,
    sourceNote: "Adapté de 01_tri.md — tri par sélection (II bis)",
    briefing:
      "Écris la fonction tri_croissant(t) qui renvoie une nouvelle liste " +
      "contenant les éléments de t triés par ordre croissant (tri par sélection).",
    constraints: ["2 ≤ len(t) ≤ 30"],
    example: { input: "t = [43, 12, 89, 7, 56]", output: "[7, 12, 43, 56, 89]" },
    functionName: "tri_croissant",
    starterCode: `def tri_croissant(t):
    # Renvoie une nouvelle liste triee par ordre croissant.
    pass
`,
    referenceSolution: `def tri_croissant(t):
    t = list(t)
    n = len(t)
    for i in range(n):
        mini = i
        for j in range(i + 1, n):
            if t[j] < t[mini]:
                mini = j
        t[i], t[mini] = t[mini], t[i]
    return t
`,
    fixedCases: [{ description: "Exemple", args: [[43, 12, 89, 7, 56]] }],
    randomCase: () => {
      const n = randomInt(3, 10);
      return [Array.from({ length: n }, () => randomInt(-50, 50))];
    },
  },
  {
    id: "classement-hitparade",
    topicId: "tri",
    title: "Le Hitparade",
    difficulty: 2,
    sourceNote: "Adapté de 01_tri.md — Problème 5 (Hitparade)",
    briefing:
      "titres et scores sont deux listes parallèles (le score de titres[i] est " +
      "scores[i]). Écris la fonction classement(titres, scores) qui renvoie " +
      "la liste des titres triée par score décroissant.",
    constraints: ["3 ≤ len(titres) ≤ 10", "0 ≤ score ≤ 100"],
    example: {
      input: 'titres = ["Happy", "Sorry", "Rosa"]\nscores = [9, 6, 12]',
      output: '["Rosa", "Happy", "Sorry"]',
    },
    functionName: "classement",
    starterCode: `def classement(titres, scores):
    # Renvoie les titres tries par score decroissant.
    pass
`,
    referenceSolution: `def classement(titres, scores):
    titres = list(titres)
    scores = list(scores)
    n = len(titres)
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if scores[j] > scores[maxi]:
                maxi = j
        scores[i], scores[maxi] = scores[maxi], scores[i]
        titres[i], titres[maxi] = titres[maxi], titres[i]
    return titres
`,
    fixedCases: [
      { description: "Exemple", args: [["Happy", "Sorry", "Rosa"], [9, 6, 12]] },
    ],
    randomCase: () => {
      const n = randomInt(3, 5);
      const titles = shuffledSample(FIRST_NAMES, n);
      const scores = titles.map(() => randomInt(0, 100));
      return [titles, scores];
    },
  },
  {
    id: "tri-decroissant-bulle",
    topicId: "tri",
    title: "Tri à bulle décroissant",
    difficulty: 1,
    sourceNote: "Adapté de 01_tri.md — I bis, tri à bulle (document_25077 (2).pdf)",
    briefing:
      "Écris la fonction tri_decroissant(t) qui renvoie une nouvelle liste " +
      "contenant les éléments de t triés par ordre décroissant, en utilisant " +
      "le tri à bulle (comparer chaque paire d'éléments voisins et les " +
      "échanger si nécessaire, en répétant les passes).",
    constraints: ["2 ≤ len(t) ≤ 30"],
    example: { input: "t = [43, 12, 89, 7, 56]", output: "[89, 56, 43, 12, 7]" },
    functionName: "tri_decroissant",
    starterCode: `def tri_decroissant(t):
    # Renvoie une nouvelle liste triee par ordre decroissant (tri a bulle).
    pass
`,
    referenceSolution: `def tri_decroissant(t):
    t = list(t)
    n = len(t)
    for i in range(n):
        for j in range(0, n - 1 - i):
            if t[j] < t[j + 1]:
                t[j], t[j + 1] = t[j + 1], t[j]
    return t
`,
    fixedCases: [{ description: "Exemple du cours", args: [[43, 12, 89, 7, 56]] }],
    randomCase: () => {
      const n = randomInt(3, 10);
      return [Array.from({ length: n }, () => randomInt(-50, 50))];
    },
  },
  {
    id: "tri-bateaux-detresse",
    topicId: "tri",
    title: "Les bateaux en détresse",
    difficulty: 3,
    sourceNote: "Adapté de 01_tri.md — Problème 2 (tri de bateaux par distance)",
    briefing:
      "Un bateau en détresse se trouve en (xd, yd). tx et ty sont deux " +
      "tableaux parallèles donnant les coordonnées de n autres bateaux. " +
      "Écris la fonction bateaux_proches(xd, yd, tx, ty) qui renvoie la " +
      "liste des coordonnées (x, y) des bateaux triée du plus proche au " +
      "plus loin du bateau en détresse (distance euclidienne).",
    constraints: ["3 ≤ n ≤ 10", "deux bateaux n'ont jamais les mêmes coordonnées"],
    example: {
      input:
        "xd = 500, yd = 300\ntx = [1000, 500, 100.25, -350, 1200]\nty = [-300, 400, -90, 75, 358.14]",
      output: "[(500, 400), (100.25, -90), (1200, 358.14), (1000, -300), (-350, 75)]",
    },
    functionName: "bateaux_proches",
    tolerance: 1e-6,
    starterCode: `def bateaux_proches(xd, yd, tx, ty):
    # Renvoie la liste des (x, y) triee du bateau le plus proche au plus loin.
    pass
`,
    referenceSolution: `def bateaux_proches(xd, yd, tx, ty):
    from math import sqrt
    n = len(tx)
    tx = list(tx)
    ty = list(ty)
    td = [sqrt((xd - tx[i]) ** 2 + (yd - ty[i]) ** 2) for i in range(n)]
    for i in range(n):
        mini = i
        for j in range(i + 1, n):
            if td[j] < td[mini]:
                mini = j
        td[i], td[mini] = td[mini], td[i]
        tx[i], tx[mini] = tx[mini], tx[i]
        ty[i], ty[mini] = ty[mini], ty[i]
    return list(zip(tx, ty))
`,
    fixedCases: [
      {
        description: "Exemple du cours (5 bateaux)",
        args: [500, 300, [1000, 500, 100.25, -350, 1200], [-300, 400, -90, 75, 358.14]],
      },
    ],
    randomCase: () => {
      const n = randomInt(3, 8);
      const xd = randomFloat(-500, 500, 2);
      const yd = randomFloat(-500, 500, 2);
      const tx = Array.from({ length: n }, () => randomFloat(-1000, 1000, 2));
      const ty = Array.from({ length: n }, () => randomFloat(-1000, 1000, 2));
      return [xd, yd, tx, ty];
    },
  },
  {
    id: "tri-reseau-social-amis",
    topicId: "tri",
    title: "Le réseau social",
    difficulty: 3,
    sourceNote: "Adapté de 01_tri.md — Problème 4 (réseau social)",
    briefing:
      "noms est la liste des X personnes (indicées de 0 à X-1) et relations " +
      "une liste de chaînes de deux chiffres (ex. \"01\" = les personnes 0 et 1 " +
      "sont amies). Écris la fonction classement_amis(noms, relations) qui " +
      "renvoie la liste des noms triée par nombre d'amis directs décroissant.",
    constraints: ["2 ≤ len(noms) ≤ 9", "chaque relation apparaît une seule fois"],
    example: {
      input:
        'noms = ["Youssef","Rayen","Yemen","Rim","Rana","Azouz"]\n' +
        'relations = ["01","04","12","34","14","30","42","23","31","51"]',
      output: '["Rayen","Rim","Rana","Youssef","Yemen","Azouz"]',
    },
    functionName: "classement_amis",
    starterCode: `def classement_amis(noms, relations):
    # Renvoie les noms tries par nombre d'amis directs decroissant.
    pass
`,
    referenceSolution: `def classement_amis(noms, relations):
    noms = list(noms)
    n = len(noms)
    compte = [0] * n
    for r in relations:
        a = int(r[0])
        b = int(r[1])
        compte[a] += 1
        compte[b] += 1
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if compte[j] > compte[maxi]:
                maxi = j
        compte[i], compte[maxi] = compte[maxi], compte[i]
        noms[i], noms[maxi] = noms[maxi], noms[i]
    return noms
`,
    fixedCases: [
      {
        description: "Exemple du cours (6 personnes)",
        args: [
          ["Youssef", "Rayen", "Yemen", "Rim", "Rana", "Azouz"],
          ["01", "04", "12", "34", "14", "30", "42", "23", "31", "51"],
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(3, 7);
      const noms = shuffledSample(FIRST_NAMES, n);
      const pairs = shuffledSample(allPairs(n), randomInt(n, Math.min(allPairs(n).length, 2 * n)));
      return [noms, pairs];
    },
  },
  {
    id: "tri-insertion-croissant",
    topicId: "tri",
    title: "Le tri par insertion",
    difficulty: 2,
    sourceNote: "Adapté de 01_tri.md — III, variante par insertion",
    briefing:
      "Écris la fonction tri_insertion(t) qui renvoie une nouvelle liste " +
      "triée par ordre croissant en utilisant le tri par insertion : on " +
      "insère chaque élément à sa place parmi les éléments déjà triés qui " +
      "le précèdent.",
    constraints: ["2 ≤ len(t) ≤ 30"],
    example: { input: "t = [43, 12, 89, 7, 56]", output: "[7, 12, 43, 56, 89]" },
    functionName: "tri_insertion",
    starterCode: `def tri_insertion(t):
    # Renvoie une nouvelle liste triee par ordre croissant (tri par insertion).
    pass
`,
    referenceSolution: `def tri_insertion(t):
    t = list(t)
    for i in range(1, len(t)):
        cle = t[i]
        j = i - 1
        while j >= 0 and t[j] > cle:
            t[j + 1] = t[j]
            j = j - 1
        t[j + 1] = cle
    return t
`,
    fixedCases: [{ description: "Exemple", args: [[43, 12, 89, 7, 56]] }],
    randomCase: () => {
      const n = randomInt(3, 10);
      return [Array.from({ length: n }, () => randomInt(-50, 50))];
    },
  },
  {
    id: "tri-votes-hitparade",
    topicId: "tri",
    title: "Le dépouillement du Hitparade",
    difficulty: 2,
    sourceNote: "Adapté de 01_tri.md — Problème 5, module generer + trier",
    briefing:
      "titres contient 5 titres de chansons. votes est la liste des choix " +
      "(un chiffre de 1 à 5) des auditeurs ; chaque vote ajoute 3 points au " +
      "score de la chanson choisie. Écris la fonction " +
      "classement_votes(titres, votes) qui calcule les scores puis renvoie " +
      "les titres triés par score décroissant.",
    constraints: ["len(titres) = 5", "chaque vote est entre 1 et 5"],
    example: {
      input:
        'titres = ["Happy","Sorry","Me Quemo","Rosa","Hello"]\n' +
        "votes = [5,4,5,1,2,5,1,2,4,1,5]",
      output: '["Hello","Happy","Sorry","Rosa","Me Quemo"]',
    },
    functionName: "classement_votes",
    starterCode: `def classement_votes(titres, votes):
    # Calcule les scores (3 points par vote) puis renvoie les titres
    # tries par score decroissant.
    pass
`,
    referenceSolution: `def classement_votes(titres, votes):
    titres = list(titres)
    n = len(titres)
    scores = [0] * n
    for v in votes:
        scores[v - 1] += 3
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if scores[j] > scores[maxi]:
                maxi = j
        scores[i], scores[maxi] = scores[maxi], scores[i]
        titres[i], titres[maxi] = titres[maxi], titres[i]
    return titres
`,
    fixedCases: [
      {
        description: "Exemple du cours (11 votes)",
        args: [["Happy", "Sorry", "Me Quemo", "Rosa", "Hello"], [5, 4, 5, 1, 2, 5, 1, 2, 4, 1, 5]],
      },
    ],
    randomCase: () => {
      const titres = shuffledSample(FIRST_NAMES, 5);
      const nbVotes = randomInt(8, 30);
      const votes = Array.from({ length: nbVotes }, () => randomInt(1, 5));
      return [titres, votes];
    },
  },
];
