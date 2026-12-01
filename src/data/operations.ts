import { randomInt } from "../lib/random";
import type { War } from "./wars";

/**
 * "Opérations spéciales" — a tier above the Fronts: each one chains 3 to 4
 * sectors in a single mission instead of combining just two, and requires
 * clearing more of each prerequisite sector (4 instead of 3) before it even
 * shows up on the map. Reuses the exact War shape (and isWarUnlocked) since
 * the unlock mechanics are identical — only the narrative framing and the
 * number of sectors chained are different.
 */
export const operations: War[] = [
  {
    id: "operation-crible-decroissant",
    topicId: "operation",
    requiredTopicIds: ["calcul-arithmetique", "tri", "recherche"],
    requiredCounts: [4, 4, 4],
    title: "Opération Crible Décroissant",
    difficulty: 3,
    sourceNote: "Combine 03_calcul_arithmetique.md (nombres premiers), 01_tri.md (sélection) et 02_recherche.md (dichotomie)",
    briefing:
      "BRIEFING — Un signal brouillé a été intercepté dans le tableau t : seuls " +
      "les nombres premiers qu'il contient sont des fréquences réelles, le " +
      "reste est du bruit. Ta mission : 1) isoler les fréquences premières, " +
      "2) les classer par puissance décroissante, 3) localiser par " +
      "dichotomie le rang exact de la fréquence cible dans ce classement. " +
      "Écris la fonction operation_crible(t, cible) qui renvoie ce rang, ou " +
      "-1 si la cible n'est pas une fréquence premières valide du signal.",
    constraints: ["3 ≤ len(t) ≤ 12", "2 ≤ éléments ≤ 100"],
    example: {
      input: "t = [10, 2, 18, 7, 43, 10, 3], cible = 7",
      output: "1",
    },
    functionName: "operation_crible",
    starterCode: `def operation_crible(t, cible):
    # 1. Isole les nombres premiers de t.
    # 2. Trie-les par ordre decroissant.
    # 3. Cherche la position de cible par dichotomie (ou -1 si absent).
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n and n % i != 0:
        i = i + 1
    return i * i > n


def operation_crible(t, cible):
    premiers = [v for v in t if est_premier(v)]
    n = len(premiers)
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if premiers[j] > premiers[maxi]:
                maxi = j
        premiers[i], premiers[maxi] = premiers[maxi], premiers[i]

    deb, fin = 0, n - 1
    while deb <= fin:
        m = (deb + fin) // 2
        if premiers[m] == cible:
            return m
        elif premiers[m] > cible:
            deb = m + 1
        else:
            fin = m - 1
    return -1
`,
    fixedCases: [
      { description: "Fréquence présente (rang 1)", args: [[10, 2, 18, 7, 43, 10, 3], 7] },
      { description: "Cible absente du signal", args: [[10, 2, 18, 7, 43, 10, 3], 99] },
    ],
    randomCase: () => {
      const n = randomInt(5, 10);
      const t = Array.from({ length: n }, () => randomInt(2, 100));
      const cible = Math.random() < 0.6 ? t[randomInt(0, n - 1)] : randomInt(101, 200);
      return [t, cible];
    },
  },
  {
    id: "operation-parite-modulaire",
    topicId: "operation",
    requiredTopicIds: ["analyse-modulaire", "calcul-arithmetique", "tri"],
    requiredCounts: [4, 4, 4],
    title: "Opération Parité Modulaire",
    difficulty: 3,
    sourceNote: "Combine 05_analyse_modulaire.md (filtrage), 03_calcul_arithmetique.md (diviseurs) et 01_tri.md",
    briefing:
      "BRIEFING — Le service de chiffrement classe les codes numériques selon " +
      "la parité de leur nombre de diviseurs : un code n'est valide pour la " +
      "transmission que s'il a un nombre PAIR de diviseurs. Ta mission : " +
      "filtrer le tableau t pour ne garder que les codes valides, puis les " +
      "trier par ordre croissant pour la file de transmission. Écris la " +
      "fonction operation_parite(t) qui renvoie cette liste triée.",
    constraints: ["3 ≤ len(t) ≤ 10", "1 ≤ éléments ≤ 500"],
    example: {
      input: "t = [4, 9, 10, 16, 6, 25]",
      output: "[6, 10]",
    },
    functionName: "operation_parite",
    starterCode: `def operation_parite(t):
    # 1. Ne garde que les elements ayant un nombre PAIR de diviseurs.
    # 2. Trie le resultat par ordre croissant.
    pass
`,
    referenceSolution: `def nb_diviseurs(n):
    nb = 0
    for i in range(1, n + 1):
        if n % i == 0:
            nb = nb + 1
    return nb


def operation_parite(t):
    filtres = [v for v in t if nb_diviseurs(v) % 2 == 0]
    n = len(filtres)
    for i in range(n):
        mini = i
        for j in range(i + 1, n):
            if filtres[j] < filtres[mini]:
                mini = j
        filtres[i], filtres[mini] = filtres[mini], filtres[i]
    return filtres
`,
    fixedCases: [{ description: "Exemple du briefing", args: [[4, 9, 10, 16, 6, 25]] }],
    randomCase: () => {
      const n = randomInt(4, 9);
      return [Array.from({ length: n }, () => randomInt(1, 500))];
    },
  },
  {
    id: "operation-duo-pgcd",
    topicId: "operation",
    requiredTopicIds: ["optimisation", "calcul-arithmetique"],
    requiredCounts: [4, 4],
    title: "Opération Duo PGCD",
    difficulty: 3,
    sourceNote: "Combine 06_optimisation.md (balayage de toutes les paires) et 03_calcul_arithmetique.md (PGCD)",
    briefing:
      "BRIEFING — Chaque paire d'agents sur le terrain partage une clé " +
      "commune égale au PGCD de leurs deux codes. L'état-major veut connaître " +
      "la clé la plus solide (la plus grande) que deux agents du tableau t " +
      "peuvent former ensemble. Ta mission : balayer TOUTES les paires " +
      "distinctes possibles, calculer leur PGCD, et retenir le maximum. " +
      "Écris la fonction operation_duo_pgcd(t) qui renvoie ce PGCD maximal.",
    constraints: ["2 ≤ len(t) ≤ 10", "1 ≤ éléments ≤ 500"],
    example: { input: "t = [8, 12, 18, 5]", output: "6" },
    functionName: "operation_duo_pgcd",
    starterCode: `def operation_duo_pgcd(t):
    # Balaye toutes les paires distinctes (i, j) et renvoie le PGCD maximal.
    pass
`,
    referenceSolution: `def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def operation_duo_pgcd(t):
    n = len(t)
    meilleur = 0
    for i in range(n):
        for j in range(i + 1, n):
            g = pgcd(t[i], t[j])
            if g > meilleur:
                meilleur = g
    return meilleur
`,
    fixedCases: [{ description: "Exemple du briefing (6 = pgcd(12,18))", args: [[8, 12, 18, 5]] }],
    randomCase: () => {
      const n = randomInt(3, 8);
      return [Array.from({ length: n }, () => randomInt(1, 500))];
    },
  },
  {
    id: "operation-grille-de-tir",
    topicId: "operation",
    requiredTopicIds: ["tableaux-2d", "tri", "recherche"],
    requiredCounts: [4, 4, 4],
    title: "Opération Grille de Tir",
    difficulty: 3,
    sourceNote: "Combine 09_tableaux_2d.md (matrice), 01_tri.md et 02_recherche.md (dichotomie par ligne)",
    briefing:
      "BRIEFING — matrice représente une grille de tir : chaque ligne est un " +
      "secteur de portées possibles, dans le désordre. Avant de pouvoir " +
      "viser, chaque ligne doit être triée. Ta mission : 1) trier chaque " +
      "ligne de la grille par ordre croissant, 2) localiser par dichotomie " +
      "dans quelle ligne et à quelle colonne se trouve la portée cible. " +
      "Écris la fonction operation_grille(matrice, cible) qui renvoie le " +
      "couple (ligne, colonne), ou (-1, -1) si la cible est hors de portée.",
    constraints: ["2 ≤ len(matrice) ≤ 6", "chaque ligne a 2 à 6 éléments"],
    example: {
      input: "matrice = [[5, 2, 8], [1, 9, 3]], cible = 9",
      output: "(1, 2)",
    },
    functionName: "operation_grille",
    starterCode: `def operation_grille(matrice, cible):
    # 1. Trie chaque ligne de la matrice par ordre croissant.
    # 2. Cherche cible par dichotomie, ligne par ligne.
    pass
`,
    referenceSolution: `def operation_grille(matrice, cible):
    trie = []
    for ligne in matrice:
        ligne = list(ligne)
        m = len(ligne)
        for i in range(m):
            mini = i
            for j in range(i + 1, m):
                if ligne[j] < ligne[mini]:
                    mini = j
            ligne[i], ligne[mini] = ligne[mini], ligne[i]
        trie.append(ligne)

    for i in range(len(trie)):
        ligne = trie[i]
        deb, fin = 0, len(ligne) - 1
        while deb <= fin:
            m = (deb + fin) // 2
            if ligne[m] == cible:
                return (i, m)
            elif ligne[m] < cible:
                deb = m + 1
            else:
                fin = m - 1
    return (-1, -1)
`,
    fixedCases: [
      { description: "Cible touchée", args: [[[5, 2, 8], [1, 9, 3]], 9] },
      { description: "Hors de portée", args: [[[5, 2, 8], [1, 9, 3]], 100] },
    ],
    randomCase: () => {
      const lignes = randomInt(2, 5);
      const matrice = Array.from({ length: lignes }, () => {
        const cols = randomInt(2, 5);
        return Array.from({ length: cols }, () => randomInt(1, 60));
      });
      const cible = Math.random() < 0.6 ? matrice[randomInt(0, lignes - 1)][0] : randomInt(61, 120);
      return [matrice, cible];
    },
  },
  {
    id: "operation-sentinelle-premiere",
    topicId: "operation",
    requiredTopicIds: ["tableaux-2d", "calcul-arithmetique", "optimisation"],
    requiredCounts: [4, 4, 4],
    title: "Opération Sentinelle Première",
    difficulty: 3,
    sourceNote: "Combine 09_tableaux_2d.md, 03_calcul_arithmetique.md (nombres premiers) et 06_optimisation.md (balayage)",
    briefing:
      "BRIEFING — Chaque ligne de la matrice correspond à un poste de garde, " +
      "et chaque code premier qu'elle contient est une sentinelle active. " +
      "L'état-major veut savoir quel poste a le plus de sentinelles actives. " +
      "Ta mission : pour chaque ligne, compter ses nombres premiers, puis " +
      "balayer tous les postes pour trouver celui qui en a le plus. Écris " +
      "la fonction operation_sentinelle(matrice) qui renvoie le couple " +
      "(indice_du_poste, nombre_de_sentinelles) du meilleur poste (le " +
      "premier trouvé en cas d'égalité).",
    constraints: ["2 ≤ len(matrice) ≤ 6", "chaque ligne a 2 à 6 éléments"],
    example: {
      input: "matrice = [[4, 6, 8], [2, 3, 5], [7, 9, 10]]",
      output: "(1, 3)",
    },
    functionName: "operation_sentinelle",
    starterCode: `def operation_sentinelle(matrice):
    # 1. Compte les nombres premiers de chaque ligne.
    # 2. Balaye les lignes et renvoie (indice, compte) du meilleur poste.
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n and n % i != 0:
        i = i + 1
    return i * i > n


def operation_sentinelle(matrice):
    meilleur_poste = 0
    meilleur_compte = -1
    for i in range(len(matrice)):
        compte = 0
        for v in matrice[i]:
            if est_premier(v):
                compte = compte + 1
        if compte > meilleur_compte:
            meilleur_compte = compte
            meilleur_poste = i
    return (meilleur_poste, meilleur_compte)
`,
    fixedCases: [
      { description: "Exemple du briefing (poste 1, 3 sentinelles)", args: [[[4, 6, 8], [2, 3, 5], [7, 9, 10]]] },
    ],
    randomCase: () => {
      const lignes = randomInt(2, 5);
      const matrice = Array.from({ length: lignes }, () => {
        const cols = randomInt(2, 5);
        return Array.from({ length: cols }, () => randomInt(1, 60));
      });
      return [matrice];
    },
  },
  {
    id: "operation-divise-et-conquiers",
    topicId: "operation",
    requiredTopicIds: ["calcul-arithmetique", "optimisation", "tri"],
    requiredCounts: [4, 4, 4],
    title: "Opération Divise et Conquiers",
    difficulty: 3,
    sourceNote: "Combine 03_calcul_arithmetique.md (somme des diviseurs), 06_optimisation.md et 01_tri.md",
    briefing:
      "BRIEFING — La puissance de feu d'un code numérique est la somme de " +
      "tous ses diviseurs. Ta mission : identifier, dans le tableau t, le " +
      "ou les codes ayant la puissance de feu maximale (balayage), puis les " +
      "trier par ordre croissant pour le rapport final. Écris la fonction " +
      "operation_divise(t) qui renvoie cette liste triée.",
    constraints: ["3 ≤ len(t) ≤ 10", "1 ≤ éléments ≤ 200"],
    example: { input: "t = [6, 10, 12, 28]", output: "[28]" },
    functionName: "operation_divise",
    starterCode: `def operation_divise(t):
    # 1. Calcule la somme des diviseurs de chaque element.
    # 2. Trouve la (ou les) valeur(s) ayant la somme maximale.
    # 3. Renvoie ces valeurs, triees par ordre croissant.
    pass
`,
    referenceSolution: `def somme_diviseurs(n):
    s = 0
    for d in range(1, n + 1):
        if n % d == 0:
            s = s + d
    return s


def operation_divise(t):
    sommes = [somme_diviseurs(v) for v in t]
    meilleure = sommes[0]
    for s in sommes:
        if s > meilleure:
            meilleure = s
    candidats = [t[i] for i in range(len(t)) if sommes[i] == meilleure]

    n = len(candidats)
    for i in range(n):
        mini = i
        for j in range(i + 1, n):
            if candidats[j] < candidats[mini]:
                mini = j
        candidats[i], candidats[mini] = candidats[mini], candidats[i]
    return candidats
`,
    fixedCases: [{ description: "Exemple du briefing (σ(28)=56 est maximal)", args: [[6, 10, 12, 28]] }],
    randomCase: () => {
      const n = randomInt(4, 9);
      return [Array.from({ length: n }, () => randomInt(1, 200))];
    },
  },
  {
    id: "operation-code-secret",
    topicId: "operation",
    requiredTopicIds: ["calcul-arithmetique", "analyse-modulaire", "recherche"],
    requiredCounts: [4, 4, 4],
    title: "Opération Code Secret",
    difficulty: 3,
    sourceNote: "Combine 03_calcul_arithmetique.md (décomposition), 05_analyse_modulaire.md et 02_recherche.md",
    briefing:
      "BRIEFING — Un message codé circule dans le tableau t. Un nombre n'est " +
      "la bonne clé que si sa décomposition en facteurs premiers compte " +
      "exactement k facteurs (avec répétition — ex. 32 = 2×2×2×2×2 compte " +
      "pour 5). Ta mission : parcourir t et renvoyer l'indice de la " +
      "première clé valide. Écris la fonction operation_code_secret(t, k) " +
      "qui renvoie cet indice, ou -1 si aucune clé ne convient.",
    constraints: ["2 ≤ len(t) ≤ 12", "2 ≤ éléments ≤ 300", "1 ≤ k ≤ 8"],
    example: { input: "t = [10, 28, 32, 17], k = 5", output: "2" },
    functionName: "operation_code_secret",
    starterCode: `def operation_code_secret(t, k):
    # Renvoie l'indice du premier element ayant exactement k facteurs
    # premiers (avec repetition), ou -1 si aucun.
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


def operation_code_secret(t, k):
    for i in range(len(t)):
        if nb_facteurs_premiers(t[i]) == k:
            return i
    return -1
`,
    fixedCases: [
      { description: "Clé trouvée (32 = 2^5)", args: [[10, 28, 32, 17], 5] },
      { description: "Aucune clé ne convient", args: [[10, 11], 9] },
    ],
    randomCase: () => {
      const n = randomInt(4, 10);
      const t = Array.from({ length: n }, () => randomInt(2, 300));
      const k = randomInt(1, 6);
      return [t, k];
    },
  },
  {
    id: "operation-everest",
    topicId: "operation",
    requiredTopicIds: ["optimisation", "tableaux-2d", "calcul-arithmetique"],
    requiredCounts: [4, 4, 4],
    title: "Opération Everest",
    difficulty: 3,
    sourceNote: "Combine 06_optimisation.md (maximum par balayage), 09_tableaux_2d.md et 03_calcul_arithmetique.md",
    briefing:
      "BRIEFING — matrice est une carte d'altitudes du terrain. Le poste de " +
      "commandement veut connaître le point culminant exact (ligne, " +
      "colonne) et savoir si son altitude est un nombre premier (un indice " +
      "stratégique pour le chiffrement radio). Écris la fonction " +
      "operation_everest(matrice) qui renvoie le triplet " +
      "(ligne_du_sommet, colonne_du_sommet, altitude_est_premiere).",
    constraints: ["2 ≤ len(matrice) ≤ 6", "chaque ligne a 2 à 6 éléments", "1 ≤ altitude ≤ 500"],
    example: {
      input: "matrice = [[4, 6, 8], [2, 43, 5], [7, 9, 10]]",
      output: "(1, 1, True)",
    },
    functionName: "operation_everest",
    starterCode: `def operation_everest(matrice):
    # 1. Balaye la matrice pour trouver l'altitude maximale et sa position.
    # 2. Renvoie (ligne, colonne, est_premiere(altitude)).
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n and n % i != 0:
        i = i + 1
    return i * i > n


def operation_everest(matrice):
    maxi = matrice[0][0]
    lig, col = 0, 0
    for i in range(len(matrice)):
        for j in range(len(matrice[i])):
            if matrice[i][j] > maxi:
                maxi = matrice[i][j]
                lig, col = i, j
    return (lig, col, est_premier(maxi))
`,
    fixedCases: [
      { description: "Exemple du briefing (sommet premier)", args: [[[4, 6, 8], [2, 43, 5], [7, 9, 10]]] },
    ],
    randomCase: () => {
      const lignes = randomInt(2, 5);
      const matrice = Array.from({ length: lignes }, () => {
        const cols = randomInt(2, 5);
        return Array.from({ length: cols }, () => randomInt(1, 500));
      });
      return [matrice];
    },
  },
  {
    id: "operation-convoi",
    topicId: "operation",
    requiredTopicIds: ["tableaux-2d", "tri", "recherche"],
    requiredCounts: [4, 4, 4],
    title: "Opération Convoi",
    difficulty: 3,
    sourceNote: "Combine 09_tableaux_2d.md (diagonale), 01_tri.md et 02_recherche.md",
    briefing:
      "BRIEFING — matrice représente les temps de trajet d'un convoi sur " +
      "plusieurs itinéraires (une ligne par itinéraire). Avant le départ, " +
      "chaque itinéraire doit être trié par temps croissant. Le poste de " +
      "contrôle veut savoir si un temps cible apparaît sur la diagonale " +
      "principale de la grille une fois triée — l'itinéraire \"de " +
      "référence\". Écris la fonction operation_convoi(matrice, cible) qui " +
      "renvoie l'indice de la diagonale où cible apparaît, ou -1 sinon.",
    constraints: ["2 ≤ len(matrice) ≤ 6", "chaque ligne a autant d'éléments que de lignes"],
    example: {
      input: "matrice = [[5, 2, 9], [8, 1, 3], [7, 6, 4]], cible = 3",
      output: "1",
    },
    functionName: "operation_convoi",
    starterCode: `def operation_convoi(matrice, cible):
    # 1. Trie chaque ligne par ordre croissant.
    # 2. Cherche cible sur la diagonale principale de la matrice triee.
    pass
`,
    referenceSolution: `def operation_convoi(matrice, cible):
    trie = []
    for ligne in matrice:
        ligne = list(ligne)
        m = len(ligne)
        for i in range(m):
            mini = i
            for j in range(i + 1, m):
                if ligne[j] < ligne[mini]:
                    mini = j
            ligne[i], ligne[mini] = ligne[mini], ligne[i]
        trie.append(ligne)

    n = min(len(trie), len(trie[0]) if trie else 0)
    for i in range(n):
        if trie[i][i] == cible:
            return i
    return -1
`,
    fixedCases: [
      { description: "Cible sur la diagonale (indice 1)", args: [[[5, 2, 9], [8, 1, 3], [7, 6, 4]], 3] },
      { description: "Cible absente de la diagonale", args: [[[5, 2, 9], [8, 1, 3], [7, 6, 4]], 100] },
    ],
    randomCase: () => {
      const n = randomInt(2, 5);
      const matrice = Array.from({ length: n }, () =>
        Array.from({ length: n }, () => randomInt(1, 60)),
      );
      const cible = Math.random() < 0.5 ? matrice[randomInt(0, n - 1)][randomInt(0, n - 1)] : randomInt(61, 120);
      return [matrice, cible];
    },
  },
  {
    id: "operation-dernier-rempart",
    topicId: "operation",
    requiredTopicIds: ["calcul-arithmetique", "tri", "recherche", "optimisation"],
    requiredCounts: [4, 4, 4, 4],
    title: "Opération Dernier Rempart",
    difficulty: 3,
    sourceNote: "Mission finale — combine 03_calcul_arithmetique.md, 01_tri.md, 02_recherche.md et 06_optimisation.md",
    briefing:
      "BRIEFING FINAL — Dernier verrou avant la frontière. Le tableau t " +
      "contient des codes mêlés à du bruit ; seuls les codes premiers sont " +
      "de vrais signaux défensifs. Ta mission, en quatre temps : " +
      "1) isole les signaux premiers de t ; 2) classe-les par puissance " +
      "décroissante ; 3) localise par dichotomie le rang du signal cible " +
      "(-1 si absent) ; 4) si la cible est confirmée, balaye tous les " +
      "signaux voisins deux à deux pour calculer la puissance de combinaison " +
      "maximale (le plus grand produit de deux signaux consécutifs du " +
      "classement). Écris la fonction operation_rempart(t, cible) qui " +
      "renvoie cette puissance maximale, ou -1 si la cible n'est pas un " +
      "signal confirmé.",
    constraints: ["3 ≤ len(t) ≤ 12", "2 ≤ éléments ≤ 100"],
    example: {
      input: "t = [10, 2, 18, 7, 43, 3, 10], cible = 7",
      output: "301",
    },
    functionName: "operation_rempart",
    starterCode: `def operation_rempart(t, cible):
    # 1. Isole les nombres premiers de t.
    # 2. Trie-les par ordre decroissant.
    # 3. Cherche cible par dichotomie (si absent, renvoie -1).
    # 4. Sinon, renvoie le plus grand produit de deux signaux consecutifs
    #    du classement (balayage).
    pass
`,
    referenceSolution: `def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n and n % i != 0:
        i = i + 1
    return i * i > n


def operation_rempart(t, cible):
    premiers = [v for v in t if est_premier(v)]
    n = len(premiers)
    for i in range(n):
        maxi = i
        for j in range(i + 1, n):
            if premiers[j] > premiers[maxi]:
                maxi = j
        premiers[i], premiers[maxi] = premiers[maxi], premiers[i]

    deb, fin = 0, n - 1
    trouve = False
    while deb <= fin:
        m = (deb + fin) // 2
        if premiers[m] == cible:
            trouve = True
            break
        elif premiers[m] > cible:
            deb = m + 1
        else:
            fin = m - 1

    if not trouve:
        return -1
    if n < 2:
        return premiers[0]

    meilleur = premiers[0] * premiers[1]
    for i in range(n - 1):
        produit = premiers[i] * premiers[i + 1]
        if produit > meilleur:
            meilleur = produit
    return meilleur
`,
    fixedCases: [
      { description: "Signal confirmé (301 = 43×7)", args: [[10, 2, 18, 7, 43, 3, 10], 7] },
      { description: "Cible non confirmée", args: [[10, 2, 18, 7, 43, 3, 10], 99] },
    ],
    randomCase: () => {
      const n = randomInt(6, 11);
      const t = Array.from({ length: n }, () => randomInt(2, 100));
      const cible = Math.random() < 0.6 ? t[randomInt(0, n - 1)] : randomInt(101, 200);
      return [t, cible];
    },
  },
];

export function getOperation(operationId: string): War | undefined {
  return operations.find((op) => op.id === operationId);
}
