import { randomFloat } from "../../lib/random";
import type { Exercise } from "./types";

export const approximationExercises: Exercise[] = [
  {
    id: "racine-heron",
    topicId: "approximation",
    title: "La racine carrée par la méthode de Héron",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — racine_Heron (document_25077 (16).pdf)",
    briefing:
      "Écris la fonction racine_heron(n) qui calcule une valeur approchée de √n " +
      "par la méthode de Héron d'Alexandrie : x₀ = n/2, puis x(k+1) = (x(k) + n/x(k)) / 2, " +
      "jusqu'à ce que deux termes consécutifs diffèrent de moins de 1e-4.",
    constraints: ["n > 0"],
    example: { input: "n = 2", output: "≈ 1.41421356" },
    functionName: "racine_heron",
    starterCode: `def racine_heron(n):
    # Renvoie une valeur approchee de racine(n) par la methode de Heron.
    pass
`,
    referenceSolution: `def racine_heron(n):
    epsilon = 1e-4
    s2 = n / 2
    while True:
        s1 = s2
        s2 = (s1 + n / s1) / 2
        if abs(s2 - s1) < epsilon:
            break
    return s2
`,
    tolerance: 1e-3,
    fixedCases: [
      { description: "√2", args: [2] },
      { description: "Carré parfait", args: [16] },
    ],
    randomCase: () => [randomFloat(1, 500, 2)],
  },
  {
    id: "pi-wallis",
    topicId: "approximation",
    title: "π par la formule de Wallis",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — Pi_Wallis",
    briefing:
      "Écris la fonction pi_wallis() qui calcule une valeur approchée de π par " +
      "la formule de Wallis : π/2 = (2/1)×(2/3)×(4/3)×(4/5)×..., en répétant " +
      "jusqu'à ce que deux termes consécutifs diffèrent de moins de 1e-4.",
    constraints: ["Aucun paramètre — la fonction ne prend rien en entrée."],
    example: { input: "pi_wallis()", output: "≈ 3.14159" },
    functionName: "pi_wallis",
    starterCode: `def pi_wallis():
    # Renvoie une valeur approchee de pi (formule de Wallis).
    pass
`,
    referenceSolution: `def pi_wallis():
    epsilon = 1e-4
    p2 = 2
    p1 = 1
    num = 2
    den = 3
    i = 2
    while not (abs(2 * p2 - 2 * p1) < epsilon):
        p1 = p2
        p2 = p1 * (num / den)
        if i % 2 == 0:
            num = num + 2
        else:
            den = den + 2
        i = i + 1
    return 2 * p2
`,
    tolerance: 1e-2,
    fixedCases: [{ description: "Approximation de π", args: [] }],
    randomCaseCount: 0,
    randomCase: () => [],
  },
  {
    id: "pi-euler",
    topicId: "approximation",
    title: "π par la formule d'Euler",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — Pi_Euler",
    briefing:
      "Écris la fonction pi_euler() qui calcule une valeur approchée de π par " +
      "la formule d'Euler : π²/6 = 1 + 1/2² + 1/3² + ..., jusqu'à ce que deux " +
      "termes consécutifs diffèrent de moins de 1e-4.",
    constraints: ["Aucun paramètre — la fonction ne prend rien en entrée."],
    example: { input: "pi_euler()", output: "≈ 3.14159" },
    functionName: "pi_euler",
    starterCode: `def pi_euler():
    # Renvoie une valeur approchee de pi (formule d'Euler).
    pass
`,
    referenceSolution: `def pi_euler():
    from math import sqrt
    epsilon = 1e-4
    s2 = 1
    i = 2
    while True:
        s1 = s2
        s2 = s1 + 1 / (i * i)
        i = i + 1
        if sqrt(6 * s2) - sqrt(6 * s1) < epsilon:
            break
    return sqrt(6 * s2)
`,
    tolerance: 1e-2,
    fixedCases: [{ description: "Approximation de π", args: [] }],
    randomCaseCount: 0,
    randomCase: () => [],
  },
  {
    id: "e-par-factorielles",
    topicId: "approximation",
    title: "e par la série des factorielles",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — e_Fact",
    briefing:
      "Écris la fonction e_approx() qui calcule une valeur approchée du " +
      "nombre e par la série e = 1 + 1/1! + 1/2! + 1/3! + ..., en répétant " +
      "jusqu'à ce que deux sommes successives diffèrent de moins de 1e-4.",
    constraints: ["Aucun paramètre — la fonction ne prend rien en entrée."],
    example: { input: "e_approx()", output: "≈ 2.71828" },
    functionName: "e_approx",
    starterCode: `def e_approx():
    # Renvoie une valeur approchee de e (serie des factorielles).
    pass
`,
    referenceSolution: `def e_approx():
    epsilon = 1e-4

    def fact(nb):
        f = 1
        for j in range(1, nb + 1):
            f = f * j
        return f

    s2 = 1
    s1 = 0
    i = 0
    while not (s2 - s1 < epsilon):
        s1 = s2
        i = i + 1
        s2 = s2 + 1 / fact(i)
    return s2
`,
    tolerance: 1e-2,
    fixedCases: [{ description: "Approximation de e", args: [] }],
    randomCaseCount: 0,
    randomCase: () => [],
  },
  {
    id: "phi-fibonacci",
    topicId: "approximation",
    title: "φ par la suite de Fibonacci",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — phi_Fib",
    briefing:
      "Écris la fonction phi_fibonacci() qui calcule une valeur approchée du " +
      "nombre d'or φ = (1+√5)/2 à l'aide de rapports successifs F(n+1)/F(n) " +
      "de la suite de Fibonacci (F(1)=1, F(2)=1), en répétant jusqu'à ce que " +
      "deux rapports successifs diffèrent de moins de 1e-4.",
    constraints: ["Aucun paramètre — la fonction ne prend rien en entrée."],
    example: { input: "phi_fibonacci()", output: "≈ 1.618" },
    functionName: "phi_fibonacci",
    starterCode: `def phi_fibonacci():
    # Renvoie une valeur approchee de phi (suite de Fibonacci).
    pass
`,
    referenceSolution: `def phi_fibonacci():
    epsilon = 1e-4
    a, b = 1, 1
    while True:
        r1 = b / a
        a, b = b, a + b
        r2 = b / a
        if abs(r2 - r1) < epsilon:
            return r2
`,
    tolerance: 1e-2,
    fixedCases: [{ description: "Approximation de φ", args: [] }],
    randomCaseCount: 0,
    randomCase: () => [],
  },
  {
    id: "heron-nombre-iterations",
    topicId: "approximation",
    title: "Combien d'itérations pour Héron ?",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — racine_Heron, Application 2",
    briefing:
      "Reprends la méthode de Héron (x₀ = n/2, x(k+1) = (x(k) + n/x(k))/2). " +
      "Écris la fonction heron_iterations(n) qui renvoie le nombre " +
      "d'itérations nécessaires pour que deux termes consécutifs diffèrent " +
      "de moins de 1e-4.",
    constraints: ["n > 0"],
    example: { input: "n = 2", output: "4" },
    functionName: "heron_iterations",
    starterCode: `def heron_iterations(n):
    # Renvoie le nombre d'iterations de la methode de Heron pour atteindre
    # la precision 1e-4.
    pass
`,
    referenceSolution: `def heron_iterations(n):
    epsilon = 1e-4
    s2 = n / 2
    it = 0
    while True:
        s1 = s2
        s2 = (s1 + n / s1) / 2
        it = it + 1
        if abs(s2 - s1) < epsilon:
            break
    return it
`,
    fixedCases: [{ description: "√2", args: [2] }],
    randomCase: () => [randomFloat(1, 500, 2)],
  },
  {
    id: "pi-euler-nombre-iterations",
    topicId: "approximation",
    title: "Combien d'itérations pour Euler ?",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — Pi_Euler",
    briefing:
      "Reprends la formule d'Euler (π²/6 = 1 + 1/2² + 1/3² + ...). Écris la " +
      "fonction pi_euler_iterations() qui renvoie le nombre d'itérations " +
      "nécessaires pour que √(6×S) converge avec une précision de 1e-4 " +
      "(même critère d'arrêt que pi_euler).",
    constraints: ["Aucun paramètre — la fonction ne prend rien en entrée."],
    example: { input: "pi_euler_iterations()", output: "97" },
    functionName: "pi_euler_iterations",
    starterCode: `def pi_euler_iterations():
    # Renvoie le nombre d'iterations de la formule d'Euler pour atteindre
    # la precision 1e-4.
    pass
`,
    referenceSolution: `from math import sqrt


def pi_euler_iterations():
    epsilon = 1e-4
    s2 = 1
    i = 2
    it = 0
    while True:
        s1 = s2
        s2 = s1 + 1 / (i * i)
        i = i + 1
        it = it + 1
        if sqrt(6 * s2) - sqrt(6 * s1) < epsilon:
            break
    return it
`,
    fixedCases: [{ description: "Nombre d'itérations", args: [] }],
    randomCaseCount: 0,
    randomCase: () => [],
  },
  {
    id: "piscines-concentriques",
    topicId: "approximation",
    title: "Les piscines concentriques",
    difficulty: 2,
    sourceNote: "Adapté de 07_approximation.md — Exercice 2 (piscines circulaires)",
    briefing:
      "Deux piscines circulaires concentriques : l'extérieure a un rayon " +
      "fixe r1 ; l'intérieure, de rayon r2, doit avoir la même surface que " +
      "l'anneau extérieur restant (donc la même surface que la moitié du " +
      "grand disque). Écris la fonction rayon_interieur(r1) qui renvoie r2.",
    expectsLoop: false,
    constraints: ["r1 > 0"],
    example: { input: "r1 = 9", output: "≈ 6.3640" },
    functionName: "rayon_interieur",
    starterCode: `def rayon_interieur(r1):
    # Renvoie r2 tel que le disque interieur et l'anneau exterieur aient
    # la meme surface (aire du disque interieur = moitie de l'aire totale).
    pass
`,
    referenceSolution: `def rayon_interieur(r1):
    from math import sqrt
    return r1 / sqrt(2)
`,
    tolerance: 1e-4,
    fixedCases: [{ description: "Exemple du cours (R1 = 9 m)", args: [9] }],
    randomCase: () => [randomFloat(1, 50, 2)],
  },
];
