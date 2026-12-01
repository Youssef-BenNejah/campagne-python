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
      "BRIEFING — Le poste d'écoute a capté un signal brouillé en provenance " +
      "du secteur nord, enregistré dans le tableau t. Les analystes savent " +
      "déjà une chose : dans ce code, seules les fréquences premières " +
      "correspondent à un émetteur réel — tout le reste n'est que du bruit " +
      "de fond destiné à noyer la véritable transmission. Ta mission se " +
      "déroule en trois temps : 1) isoler les fréquences premières présentes " +
      "dans t et écarter le bruit, 2) classer ces fréquences par puissance " +
      "décroissante, exactement comme l'opérateur radio classe les signaux " +
      "les plus forts en tête, 3) localiser par dichotomie le rang exact où " +
      "se trouve la fréquence cible dans ce classement, pour confirmer ou " +
      "infirmer sa présence. Écris la fonction operation_crible(t, cible) " +
      "qui renvoie ce rang, ou -1 si la cible n'est pas une fréquence " +
      "première valide du signal intercepté.",
    hints: [
      "Commence par séparer le problème en deux étapes bien distinctes : d'abord filtrer (ne garder que les nombres premiers de t), puis seulement trier le résultat filtré — ne mélange pas les deux dans la même boucle.",
      "Pour tester si un nombre est premier, un diviseur candidat i n'a besoin d'aller que jusqu'à i*i <= n : pas la peine de tester tous les diviseurs jusqu'à n.",
      "Une fois la liste des premiers triée par ordre décroissant, la recherche dichotomique doit comparer dans le bon sens : si l'élément du milieu est PLUS GRAND que la cible, c'est qu'il faut chercher plus loin (à droite), puisque la liste descend au lieu de monter.",
    ],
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
      "BRIEFING — Le service de chiffrement vient de mettre à jour son " +
      "protocole de transmission : désormais, un code numérique n'est " +
      "considéré comme valide pour la file d'attente que s'il possède un " +
      "nombre PAIR de diviseurs — un reliquat d'une vieille convention " +
      "militaire selon laquelle un code au nombre impair de diviseurs (donc " +
      "un carré parfait) est jugé trop prévisible pour être sûr. Le tableau " +
      "t contient le lot de codes à traiter avant l'envoi. Ta mission : " +
      "filtrer t pour ne garder que les codes valides selon ce critère, puis " +
      "les trier par ordre croissant pour respecter l'ordre de la file de " +
      "transmission. Écris la fonction operation_parite(t) qui renvoie " +
      "cette liste triée.",
    hints: [
      "Il te faut une fonction auxiliaire qui compte le nombre de diviseurs d'un entier n — pense à la réutiliser plutôt que de refaire le calcul à chaque comparaison.",
      "Construis d'abord la liste filtrée (les valeurs dont le compte de diviseurs est pair), complètement séparée du tri : fais une passe, puis seulement ensuite trie ce qui reste.",
      "Pour trier, un tri par sélection suffit très bien ici : à chaque tour, cherche le plus petit élément restant et échange-le avec la position courante — pas besoin d'un algorithme plus compliqué.",
    ],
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
      "BRIEFING — Protocole de terrain : chaque paire d'agents infiltrés " +
      "partage une clé de communication commune, égale au PGCD de leurs " +
      "deux codes personnels. Plus cette clé est grande, plus la liaison " +
      "radio entre les deux agents est jugée robuste face au brouillage " +
      "ennemi. L'état-major veut savoir, parmi tous les agents déployés et " +
      "listés dans le tableau t, quelle est la clé la plus solide que deux " +
      "d'entre eux peuvent former ensemble — toutes les paires possibles " +
      "doivent être envisagées, sans en négliger aucune. Ta mission : " +
      "balayer TOUTES les paires distinctes du tableau, calculer leur PGCD, " +
      "et retenir le maximum obtenu. Écris la fonction operation_duo_pgcd(t) " +
      "qui renvoie ce PGCD maximal.",
    hints: [
      "Il te faut deux boucles imbriquées pour examiner toutes les paires (i, j) avec i différent de j, sans compter deux fois la même paire ni comparer un agent avec lui-même.",
      "Pour que j ne reparte pas de zéro à chaque tour (ce qui recompterait des paires déjà vues), fais démarrer j à i + 1 dans la boucle intérieure.",
      "L'algorithme d'Euclide donne le PGCD de deux nombres a et b en une boucle : tant que b n'est pas nul, remplace (a, b) par (b, a % b) ; le PGCD final est la valeur de a.",
    ],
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
      "BRIEFING — La batterie d'artillerie reçoit sa table de tir pour " +
      "l'assaut imminent : matrice représente la grille de portées " +
      "possibles, une ligne par secteur de tir, mais les valeurs y ont été " +
      "notées dans le désordre par les observateurs pressés sur le terrain. " +
      "Avant que le chef de pièce puisse donner l'ordre de viser, chaque " +
      "ligne doit impérativement être remise en ordre croissant, sans quoi " +
      "aucune recherche de portée ne sera fiable. Ta mission se fait en deux " +
      "temps : 1) trier chaque ligne de la grille par ordre croissant, " +
      "2) localiser ensuite par dichotomie, secteur par secteur, dans " +
      "quelle ligne et à quelle colonne se trouve la portée cible annoncée " +
      "par l'observateur. Écris la fonction operation_grille(matrice, " +
      "cible) qui renvoie le couple (ligne, colonne), ou (-1, -1) si la " +
      "cible est hors de portée sur toute la grille.",
    hints: [
      "Traite le problème ligne par ligne : pour chaque ligne de la matrice, trie-la d'abord indépendamment des autres avant de penser à la recherche.",
      "Une fois une ligne triée, une recherche dichotomique classique (comparer le milieu, réduire à gauche ou à droite) te donne sa position dans CETTE ligne — pense à garder l'indice de la ligne en plus de celui de la colonne.",
      "Si la dichotomie échoue sur une ligne, ce n'est pas forcément fini : il faut essayer la ligne suivante avant de conclure que la cible est hors de portée partout.",
    ],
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
      "BRIEFING — Le long de la ligne de défense, chaque ligne de la " +
      "matrice correspond à un poste de garde distinct, et chaque code " +
      "premier qu'elle contient représente une sentinelle réellement " +
      "active à ce poste (les autres codes ne sont que des leurres destinés " +
      "à tromper une inspection rapide). Avant de décider où masser les " +
      "renforts, l'état-major veut savoir sans ambiguïté quel poste dispose " +
      "du plus grand nombre de sentinelles actives. Ta mission : pour " +
      "chaque ligne de la matrice, compter précisément ses nombres premiers, " +
      "puis balayer tous les postes pour identifier celui qui en compte le " +
      "plus (en cas d'égalité stricte entre deux postes, c'est le premier " +
      "rencontré qui l'emporte). Écris la fonction " +
      "operation_sentinelle(matrice) qui renvoie le couple " +
      "(indice_du_poste, nombre_de_sentinelles) du meilleur poste.",
    hints: [
      "Découpe le travail en deux étapes bien séparées : d'abord une fonction qui compte les nombres premiers d'UNE seule ligne, ensuite une boucle qui applique cette fonction à chaque ligne de la matrice.",
      "Garde en mémoire deux variables au fil du balayage : l'indice du meilleur poste vu jusqu'ici, et son compte de sentinelles — mets-les à jour uniquement quand tu trouves STRICTEMENT mieux.",
      "Pour que le premier poste trouvé en cas d'égalité l'emporte, utilise une comparaison stricte (nombre_courant > meilleur_compte) et non une comparaison large (>=) lors de la mise à jour.",
    ],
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
      "BRIEFING — Dans la doctrine du génie militaire, la puissance de feu " +
      "réelle d'un code numérique ne se résume pas à sa valeur brute : elle " +
      "se mesure à la somme de TOUS ses diviseurs, du plus petit au plus " +
      "grand, qui représentent chacun une ressource mobilisable. Le tableau " +
      "t contient le stock de codes disponibles pour l'opération. Ta " +
      "mission : identifier, par balayage complet du tableau, le ou les " +
      "codes ayant la puissance de feu maximale, puis les trier par ordre " +
      "croissant pour le rapport final transmis au quartier général. Écris " +
      "la fonction operation_divise(t) qui renvoie cette liste triée.",
    hints: [
      "Commence par une fonction auxiliaire qui calcule la somme des diviseurs d'un seul nombre, en testant chaque diviseur candidat de 1 à n inclus.",
      "Il peut y avoir PLUSIEURS codes qui atteignent la même somme maximale — pense à collecter tous les candidats égaux au maximum, pas seulement le premier trouvé.",
      "Une fois les candidats identifiés, un tri par sélection classique (chercher le minimum restant à chaque tour) suffit pour les remettre en ordre croissant.",
    ],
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
      "BRIEFING — Un message codé en provenance d'un agent infiltré circule " +
      "dans le tableau t, mélangé à des leurres destinés à égarer d'éventuels " +
      "interception ennemies. Le chiffre convenu stipule qu'un nombre n'est " +
      "la bonne clé de déchiffrement que si sa décomposition en facteurs " +
      "premiers compte exactement k facteurs, chaque répétition comptant " +
      "pour elle-même (exemple : 32 = 2×2×2×2×2 compte pour 5 facteurs, pas " +
      "pour 1). Ta mission : parcourir t dans l'ordre et renvoyer l'indice " +
      "de la première clé valide rencontrée — c'est elle, et elle seule, " +
      "qu'il faut transmettre au service de déchiffrement. Écris la " +
      "fonction operation_code_secret(t, k) qui renvoie cet indice, ou -1 " +
      "si aucune clé du tableau ne convient.",
    hints: [
      "Sépare bien deux notions : le NOMBRE de facteurs premiers avec répétition (ce qu'on te demande), et le nombre de facteurs premiers DISTINCTS (ce n'est pas la même chose, ex. 8 = 2×2×2 a 3 facteurs avec répétition mais 1 seul distinct).",
      "Pour décomposer n, fais-le diviser successivement par 2, puis 3, puis 4, etc. : à chaque fois que la division tombe juste, incrémente ton compteur et continue à diviser par le MÊME diviseur avant de passer au suivant.",
      "La fonction doit s'arrêter dès qu'elle trouve le premier élément de t qui correspond exactement à k facteurs — pas besoin de continuer à parcourir le reste du tableau après l'avoir trouvé.",
    ],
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
      "BRIEFING — L'équipe de reconnaissance en haute altitude a relevé la " +
      "carte topographique du secteur : matrice représente les altitudes du " +
      "terrain, case par case. Le poste de commandement a besoin de deux " +
      "informations précises avant de valider le point de largage : d'abord " +
      "l'emplacement exact (ligne, colonne) du point culminant de toute la " +
      "carte, et ensuite si son altitude est un nombre premier — un détail " +
      "qui, par convention, sert d'indice stratégique pour choisir la clé de " +
      "chiffrement radio de la zone. Écris la fonction " +
      "operation_everest(matrice) qui renvoie le triplet " +
      "(ligne_du_sommet, colonne_du_sommet, altitude_est_premiere).",
    hints: [
      "Initialise ton maximum avec la toute première case de la matrice (matrice[0][0]) et ses coordonnées (0, 0), puis balaye le reste avec deux boucles imbriquées, l'une pour les lignes, l'autre pour les colonnes.",
      "Ne mets à jour le maximum, la ligne et la colonne mémorisées QUE lorsque tu trouves une valeur strictement plus grande — sinon tu risques de garder les mauvaises coordonnées en cas d'égalité.",
      "Une fois le sommet trouvé, applique ta fonction de primalité habituelle sur SA valeur uniquement (pas sur toute la matrice) pour obtenir le troisième élément du triplet.",
    ],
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
      "BRIEFING — Un convoi logistique s'apprête à traverser une zone " +
      "disputée, et matrice représente les temps de trajet estimés sur " +
      "plusieurs itinéraires de repli, une ligne par itinéraire. Avant le " +
      "départ, chaque itinéraire doit impérativement être trié par temps " +
      "croissant, pour que le convoi emprunte toujours le tronçon le plus " +
      "rapide disponible à chaque étape. Le poste de contrôle, lui, " +
      "s'intéresse à une chose précise : savoir si un temps cible apparaît " +
      "sur la diagonale principale de la grille une fois celle-ci triée — " +
      "cette diagonale représentant conventionnellement l'itinéraire \"de " +
      "référence\" validé par l'état-major. Écris la fonction " +
      "operation_convoi(matrice, cible) qui renvoie l'indice de la diagonale " +
      "où cible apparaît, ou -1 si elle n'y figure pas.",
    hints: [
      "Trie chaque ligne de la matrice indépendamment des autres AVANT de t'intéresser à la diagonale — l'ordre des colonnes change une fois triée, donc fais cette étape en premier.",
      "La diagonale principale d'une matrice carrée triée, c'est l'ensemble des éléments matrice[i][i] : même indice de ligne et de colonne, pour chaque i.",
      "Si matrice n'est pas forcément carrée, limite ton parcours de la diagonale au plus petit des deux : le nombre de lignes et le nombre de colonnes de la première ligne.",
    ],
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
      "BRIEFING FINAL — Dernier verrou avant la frontière. Toutes les autres " +
      "opérations ont convergé vers ce point unique, et c'est désormais au " +
      "tableau t de livrer son dernier secret : il contient des codes " +
      "mêlés à du bruit de diversion, et seuls les codes premiers " +
      "constituent de vrais signaux défensifs sur lesquels s'appuyer. Ta " +
      "mission se déroule en quatre temps, chacun s'appuyant sur le " +
      "précédent : 1) isole les signaux premiers de t en écartant le bruit ; " +
      "2) classe ces signaux par puissance décroissante ; 3) localise par " +
      "dichotomie le rang exact du signal cible dans ce classement (-1 s'il " +
      "est absent) ; 4) si et seulement si la cible est confirmée, balaye " +
      "tous les signaux voisins deux à deux dans le classement pour calculer " +
      "la puissance de combinaison maximale, c'est-à-dire le plus grand " +
      "produit obtenu entre deux signaux consécutifs. Écris la fonction " +
      "operation_rempart(t, cible) qui renvoie cette puissance maximale, " +
      "ou -1 si la cible n'est pas un signal confirmé.",
    hints: [
      "Réutilise exactement la même démarche que pour isoler et trier les signaux premiers que dans les opérations précédentes : filtre d'abord, trie ensuite, dichotomie en dernier — ne saute pas directement à l'étape finale.",
      "L'étape 4 ne doit s'exécuter QUE si la dichotomie de l'étape 3 a confirmé que la cible est bien présente dans la liste triée — sinon la fonction doit renvoyer -1 immédiatement, sans calculer de produit.",
      "\"Deux signaux consécutifs du classement\" veut dire : pour chaque indice i de 0 à n-2, regarde le produit entre l'élément i et l'élément i+1 de la liste déjà triée, et retiens le plus grand de ces produits.",
    ],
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
