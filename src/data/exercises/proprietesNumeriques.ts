import { randomInt } from "../../lib/random";
import type { Exercise } from "./types";

export const proprietesNumeriquesExercises: Exercise[] = [
  {
    id: "nombre-oblong",
    topicId: "proprietes-numeriques",
    title: "Les nombres oblongs",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — Est_Oblong",
    briefing:
      "Un nombre est dit oblong s'il est le produit de deux entiers naturels " +
      "consécutifs (ex. 12 = 3×4, 272 = 16×17). Écris la fonction est_oblong(x) " +
      "qui renvoie True si x est oblong, False sinon.",
    constraints: ["1 ≤ x ≤ 9999"],
    example: { input: "x = 272", output: "True" },
    functionName: "est_oblong",
    starterCode: `def est_oblong(x):
    # Renvoie True si x est le produit de deux entiers consecutifs.
    pass
`,
    referenceSolution: `def est_oblong(x):
    i = 0
    while i * (i + 1) < x:
        i = i + 1
    return i * (i + 1) == x
`,
    fixedCases: [
      { description: "Oblong (272 = 16×17)", args: [272] },
      { description: "Non oblong", args: [100] },
    ],
    randomCase: () => {
      if (Math.random() < 0.5) {
        const i = randomInt(1, 99);
        return [i * (i + 1)];
      }
      return [randomInt(1, 9999)];
    },
  },
  {
    id: "k-parfait",
    topicId: "proprietes-numeriques",
    title: "Les nombres k-parfaits",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — k-parfait",
    briefing:
      "Un nombre P est dit k-parfait si la somme de tous ses diviseurs positifs " +
      "(y compris 1 et lui-même) est égale à k×P. Écris la fonction " +
      "est_k_parfait(p, k) qui renvoie True ou False.",
    constraints: ["1 ≤ p ≤ 1000", "1 ≤ k ≤ 5"],
    example: { input: "p = 28, k = 2", output: "True" },
    functionName: "est_k_parfait",
    starterCode: `def est_k_parfait(p, k):
    # Renvoie True si p est k-parfait, False sinon.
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
`,
    fixedCases: [
      { description: "28 est 2-parfait", args: [28, 2] },
      { description: "120 est 3-parfait", args: [120, 3] },
      { description: "Non k-parfait", args: [10, 2] },
    ],
    randomCase: () => [randomInt(1, 1000), randomInt(1, 5)],
  },
  {
    id: "unitairement-parfait",
    topicId: "proprietes-numeriques",
    title: "Les nombres unitairement parfaits",
    difficulty: 3,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — UnitParf",
    briefing:
      "Un diviseur unitaire D de N vérifie D | N et PGCD(D, N/D) = 1. N est dit " +
      "unitairement parfait s'il est égal à la somme de ses diviseurs unitaires " +
      "(sauf lui-même). Écris la fonction est_unitairement_parfait(n).",
    constraints: ["2 ≤ n ≤ 500"],
    example: { input: "n = 60", output: "True" },
    functionName: "est_unitairement_parfait",
    starterCode: `def est_unitairement_parfait(n):
    # Renvoie True si n est unitairement parfait, False sinon.
    pass
`,
    referenceSolution: `def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def est_unitairement_parfait(n):
    s = 0
    for d in range(1, n):
        if n % d == 0 and pgcd(d, n // d) == 1:
            s = s + d
    return s == n
`,
    fixedCases: [
      { description: "60 est unitairement parfait", args: [60] },
      { description: "36 ne l'est pas", args: [36] },
    ],
    randomCase: () => [randomInt(2, 500)],
  },
  {
    id: "produit-diviseurs-propres",
    topicId: "proprietes-numeriques",
    title: "ProdDiv : le produit des diviseurs propres",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — ProdDiv",
    briefing:
      "Un entier N vérifie la propriété ProdDiv si le produit de tous ses " +
      "diviseurs sauf lui-même est égal à N. Écris la fonction " +
      "est_proddiv(n) qui renvoie True si n vérifie cette propriété, False " +
      "sinon.",
    constraints: ["2 ≤ n ≤ 10000"],
    example: { input: "n = 10", output: "True" },
    functionName: "est_proddiv",
    starterCode: `def est_proddiv(n):
    # Renvoie True si le produit des diviseurs de n (sauf n) vaut n.
    pass
`,
    referenceSolution: `def produit_div_propres(n):
    p = 1
    for d in range(1, n):
        if n % d == 0:
            p = p * d
    return p


def est_proddiv(n):
    return produit_div_propres(n) == n
`,
    fixedCases: [
      { description: "10 = 1×2×5", args: [10] },
      { description: "12 ne vérifie pas", args: [12] },
    ],
    randomCase: () => [randomInt(2, 10000)],
  },
  {
    id: "porte-bonheur",
    topicId: "proprietes-numeriques",
    title: "Les numéros porte-bonheur",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — Porte-bonheur",
    briefing:
      "Un nombre X à 4 chiffres est dit porte-bonheur si ses chiffres " +
      "forment une suite arithmétique (différence constante et non nulle " +
      "entre deux chiffres successifs). Écris la fonction " +
      "est_porte_bonheur(x) qui renvoie True ou False.",
    constraints: ["1000 ≤ x ≤ 9999"],
    example: { input: "x = 1357", output: "True" },
    functionName: "est_porte_bonheur",
    starterCode: `def est_porte_bonheur(x):
    # Renvoie True si les 4 chiffres de x forment une suite arithmetique.
    pass
`,
    referenceSolution: `def est_porte_bonheur(x):
    d1 = x // 1000
    d2 = (x // 100) % 10
    d3 = (x // 10) % 10
    d4 = x % 10
    r = d2 - d1
    return r != 0 and (d3 - d2 == r) and (d4 - d3 == r)
`,
    fixedCases: [
      { description: "1357 (raison 2)", args: [1357] },
      { description: "8765 (raison -1)", args: [8765] },
      { description: "3679 n'est pas porte-bonheur", args: [3679] },
    ],
    randomCase: () => [randomInt(1000, 9999)],
  },
  {
    id: "puiss-div",
    topicId: "proprietes-numeriques",
    title: "PuissDiv : une puissance de N",
    difficulty: 3,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — PuissDiv",
    briefing:
      "Un entier N vérifie la propriété PuissDiv si le produit de ses " +
      "diviseurs (sauf lui-même) est une puissance de N avec un exposant " +
      "strictement positif. Écris la fonction est_puissdiv(n) qui renvoie " +
      "True ou False.",
    constraints: ["2 ≤ n ≤ 1000"],
    example: { input: "n = 12", output: "True" },
    functionName: "est_puissdiv",
    starterCode: `def est_puissdiv(n):
    # Renvoie True si le produit des diviseurs de n (sauf n) est une
    # puissance de n (exposant > 0).
    pass
`,
    referenceSolution: `def produit_div_propres(n):
    p = 1
    for d in range(1, n):
        if n % d == 0:
            p = p * d
    return p


def est_puissance(p, n):
    if p <= 1:
        return False
    while p % n == 0:
        p = p // n
    return p == 1


def est_puissdiv(n):
    return est_puissance(produit_div_propres(n), n)
`,
    fixedCases: [
      { description: "6 = 6¹", args: [6] },
      { description: "12 : produit = 144 = 12²", args: [12] },
      { description: "9 ne vérifie pas", args: [9] },
    ],
    randomCase: () => [randomInt(2, 1000)],
  },
  {
    id: "nombres-homogenes",
    topicId: "proprietes-numeriques",
    title: "Des nombres homogènes ?",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — Nombres homogènes",
    briefing:
      "Deux entiers N et M (5 ≤ N < M) sont dits homogènes s'ils admettent " +
      "exactement les mêmes facteurs premiers. Écris la fonction " +
      "sont_homogenes(n, m) qui renvoie True ou False.",
    constraints: ["5 ≤ n < m ≤ 10000"],
    example: { input: "n = 60, m = 90", output: "True" },
    functionName: "sont_homogenes",
    starterCode: `def sont_homogenes(n, m):
    # Renvoie True si n et m ont exactement les memes facteurs premiers.
    pass
`,
    referenceSolution: `def facteurs_premiers_distincts(x):
    f = []
    d = 2
    while d <= x:
        if x % d == 0:
            if d not in f:
                f.append(d)
            while x % d == 0:
                x = x // d
        d = d + 1
    return f


def sont_homogenes(n, m):
    return sorted(facteurs_premiers_distincts(n)) == sorted(facteurs_premiers_distincts(m))
`,
    fixedCases: [
      { description: "60 et 90 (facteurs 2,3,5)", args: [60, 90] },
      { description: "60 et 420 (420 a aussi 7)", args: [60, 420] },
    ],
    randomCase: () => {
      const n = randomInt(5, 500);
      const m = randomInt(n + 1, 10000);
      return [n, m];
    },
  },
  {
    id: "k-pp",
    topicId: "proprietes-numeriques",
    title: "Les nombres k-pp",
    difficulty: 2,
    sourceNote: "Adapté de 10_corrections_proprietes_numeriques.md — k-pp",
    briefing:
      "Un nombre est dit k-pp s'il s'écrit comme un produit de k nombres " +
      "premiers, non nécessairement distincts (ex. 32 = 2×2×2×2×2 est " +
      "5-pp). Écris la fonction est_k_pp(n, k) qui renvoie True ou False.",
    constraints: ["2 ≤ n ≤ 100000", "1 ≤ k ≤ 20"],
    example: { input: "n = 32, k = 5", output: "True" },
    functionName: "est_k_pp",
    starterCode: `def est_k_pp(n, k):
    # Renvoie True si n s'ecrit comme un produit de k nombres premiers.
    pass
`,
    referenceSolution: `def nb_facteurs_premiers(x):
    c = 0
    d = 2
    while x > 1:
        while x % d == 0:
            c = c + 1
            x = x // d
        d = d + 1
    return c


def est_k_pp(n, k):
    return nb_facteurs_premiers(n) == k
`,
    fixedCases: [
      { description: "32 = 2^5 est 5-pp", args: [32, 5] },
      { description: "17 est 1-pp (premier)", args: [17, 1] },
      { description: "32 n'est pas 2-pp", args: [32, 2] },
    ],
    randomCase: () => [randomInt(2, 100000), randomInt(1, 10)],
  },
];
