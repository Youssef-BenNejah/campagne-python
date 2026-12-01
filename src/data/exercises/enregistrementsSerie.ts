import { FIRST_NAMES, randomInt, shuffledSample } from "../../lib/random";
import type { Exercise } from "./types";

export const enregistrementsSerieExercises: Exercise[] = [
  {
    id: "joueur-gagnant",
    topicId: "enregistrements-serie",
    title: "Le joueur gagnant",
    difficulty: 1,
    sourceNote: "Adapté de 11_enregistrements_serie.md — Exercice 2 (JOUEUR, Gagnant)",
    briefing:
      "Un joueur est représenté par un dictionnaire avec les champs \"nom\" et " +
      '"score". Écris la fonction gagnant(j1, j2) qui renvoie le nom du joueur ' +
      "ayant le score le plus élevé (j1 en cas d'égalité).",
    expectsLoop: false,
    constraints: ["0 ≤ score ≤ 1000"],
    example: {
      input: 'j1 = {"nom": "Ali", "score": 12}\nj2 = {"nom": "Omar", "score": 18}',
      output: '"Omar"',
    },
    functionName: "gagnant",
    starterCode: `def gagnant(j1, j2):
    # Renvoie le nom du joueur au score le plus eleve (j1 si egalite).
    pass
`,
    referenceSolution: `def gagnant(j1, j2):
    if j2["score"] > j1["score"]:
        return j2["nom"]
    return j1["nom"]
`,
    fixedCases: [
      {
        description: "Exemple du cours",
        args: [
          { nom: "Ali", score: 12 },
          { nom: "Omar", score: 18 },
        ],
      },
      {
        description: "Égalité (j1 gagne par convention)",
        args: [
          { nom: "Ali", score: 10 },
          { nom: "Omar", score: 10 },
        ],
      },
    ],
    randomCase: () => {
      const [n1, n2] = shuffledSample(FIRST_NAMES, 2);
      return [
        { nom: n1, score: randomInt(0, 1000) },
        { nom: n2, score: randomInt(0, 1000) },
      ];
    },
  },
  {
    id: "eleve-meilleure-moyenne",
    topicId: "enregistrements-serie",
    title: "Le meilleur élève",
    difficulty: 1,
    sourceNote: "Adapté de 11_enregistrements_serie.md — Exercice 3 (ELEVE, Indice_Max)",
    briefing:
      "eleves est une liste d'enregistrements avec les champs \"nom\" et " +
      '"moyenne". Écris la fonction meilleur_eleve(eleves) qui renvoie le nom ' +
      "de l'élève ayant la moyenne la plus élevée (le premier en cas d'égalité).",
    constraints: ["2 ≤ len(eleves) ≤ 20", "0 ≤ moyenne ≤ 20"],
    example: {
      input:
        'eleves = [{"nom": "Ali", "moyenne": 12}, {"nom": "Rim", "moyenne": 16.5}]',
      output: '"Rim"',
    },
    functionName: "meilleur_eleve",
    starterCode: `def meilleur_eleve(eleves):
    # Renvoie le nom de l'eleve ayant la moyenne la plus elevee.
    pass
`,
    referenceSolution: `def meilleur_eleve(eleves):
    imax = 0
    for i in range(1, len(eleves)):
        if eleves[i]["moyenne"] > eleves[imax]["moyenne"]:
            imax = i
    return eleves[imax]["nom"]
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [[{ nom: "Ali", moyenne: 12 }, { nom: "Rim", moyenne: 16.5 }]],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 6);
      const names = shuffledSample(FIRST_NAMES, n);
      return [names.map((nom) => ({ nom, moyenne: Number(randomInt(0, 2000) / 100) }))];
    },
  },
  {
    id: "adherent-bonus-anciennete",
    topicId: "enregistrements-serie",
    title: "Le bonus d'ancienneté",
    difficulty: 2,
    sourceNote: "Adapté de 11_enregistrements_serie.md — Exercice 5 (ADHERENT)",
    briefing:
      'Un adhérent est un dictionnaire avec les champs "annee" et "mois" ' +
      "(date d'adhésion). Écris la fonction bonus(adherent, annee_actuelle, " +
      "mois_actuel) qui renvoie le nombre d'heures offertes : l'ancienneté en " +
      "mois si elle dépasse 60 mois (5 ans), 0 sinon. Ancienneté = " +
      "(annee_actuelle - annee)×12 + (mois_actuel - mois).",
    expectsLoop: false,
    constraints: ["2000 ≤ annee ≤ annee_actuelle", "1 ≤ mois, mois_actuel ≤ 12"],
    example: {
      input: 'adherent = {"annee": 2015, "mois": 1}, annee_actuelle = 2021, mois_actuel = 3',
      output: "74",
    },
    functionName: "bonus",
    starterCode: `def bonus(adherent, annee_actuelle, mois_actuel):
    # Renvoie le bonus en heures (anciennete en mois si > 60, sinon 0).
    pass
`,
    referenceSolution: `def anciennete(adherent, annee_actuelle, mois_actuel):
    return (annee_actuelle - adherent["annee"]) * 12 + (mois_actuel - adherent["mois"])


def bonus(adherent, annee_actuelle, mois_actuel):
    anc = anciennete(adherent, annee_actuelle, mois_actuel)
    if anc > 60:
        return anc
    return 0
`,
    fixedCases: [
      {
        description: "Exemple du cours (74 mois d'ancienneté)",
        args: [{ annee: 2015, mois: 1 }, 2021, 3],
      },
      {
        description: "Ancienneté insuffisante",
        args: [{ annee: 2019, mois: 1 }, 2021, 3],
      },
    ],
    randomCase: () => {
      const anneeActuelle = randomInt(2015, 2026);
      const moisActuel = randomInt(1, 12);
      const annee = randomInt(2000, anneeActuelle);
      const mois = randomInt(1, 12);
      return [{ annee, mois }, anneeActuelle, moisActuel];
    },
  },
  {
    id: "clients-regroupement-loisir",
    topicId: "enregistrements-serie",
    title: "Le site de rencontres",
    difficulty: 2,
    sourceNote: "Adapté de 11_enregistrements_serie.md — Exercice 4 (CLIENT)",
    briefing:
      "clients est une liste d'enregistrements avec les champs \"id\" " +
      "(entier) et \"loisir\" (\"Sport\" ou \"Jardinage\"). Écris la fonction " +
      "regrouper_par_loisir(clients) qui renvoie un couple (ids_sport, " +
      "ids_jardinage) : les identifiants des clients de chaque groupe, " +
      "dans l'ordre d'origine.",
    constraints: ["1 ≤ len(clients) ≤ 30"],
    example: {
      input:
        'clients = [{"id": 1, "loisir": "Sport"}, {"id": 2, "loisir": "Jardinage"}, ' +
        '{"id": 3, "loisir": "Sport"}]',
      output: "([1, 3], [2])",
    },
    functionName: "regrouper_par_loisir",
    starterCode: `def regrouper_par_loisir(clients):
    # Renvoie (ids_sport, ids_jardinage).
    pass
`,
    referenceSolution: `def regrouper_par_loisir(clients):
    sport = [c["id"] for c in clients if c["loisir"] == "Sport"]
    jardinage = [c["id"] for c in clients if c["loisir"] == "Jardinage"]
    return (sport, jardinage)
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [
          [
            { id: 1, loisir: "Sport" },
            { id: 2, loisir: "Jardinage" },
            { id: 3, loisir: "Sport" },
          ],
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 10);
      const clients = Array.from({ length: n }, (_, i) => ({
        id: i + 1,
        loisir: Math.random() < 0.5 ? "Sport" : "Jardinage",
      }));
      return [clients];
    },
  },
  {
    id: "livres-disponibles",
    topicId: "enregistrements-serie",
    title: "Les livres encore disponibles",
    difficulty: 1,
    sourceNote: "Adapté de 11_enregistrements_serie.md (Document 10) — AfficherDisponibles",
    briefing:
      "livres est une liste d'enregistrements avec les champs \"titre\" et " +
      '"disponible" (booléen). Écris la fonction disponibles(livres) qui ' +
      "renvoie la liste des titres encore disponibles, dans l'ordre " +
      "d'origine.",
    constraints: ["1 ≤ len(livres) ≤ 30"],
    example: {
      input:
        'livres = [{"titre": "A", "disponible": True}, {"titre": "B", "disponible": False}]',
      output: '["A"]',
    },
    functionName: "disponibles",
    starterCode: `def disponibles(livres):
    # Renvoie les titres des livres encore disponibles.
    pass
`,
    referenceSolution: `def disponibles(livres):
    return [l["titre"] for l in livres if l["disponible"]]
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [[{ titre: "A", disponible: true }, { titre: "B", disponible: false }]],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 8);
      const titres = shuffledSample(FIRST_NAMES, n);
      return [titres.map((titre) => ({ titre, disponible: Math.random() < 0.6 }))];
    },
  },
  {
    id: "fiches-covid-zero-cas",
    topicId: "enregistrements-serie",
    title: "Zéro cas détecté",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Exercice corrigé 3 (fiches COVID-19)",
    briefing:
      "fiches est une liste d'enregistrements avec les champs \"nomgov\" " +
      '(chaîne), "numj" (numéro de jour) et "nbrp" (nombre de cas positifs). ' +
      "Écris la fonction fiches_zero_cas(fiches) qui renvoie la liste des " +
      "couples (nomgov, numj) des fiches où nbrp vaut 0.",
    constraints: ["1 ≤ len(fiches) ≤ 100"],
    example: {
      input:
        'fiches = [{"nomgov": "Tunis", "numj": 1, "nbrp": 0}, ' +
        '{"nomgov": "Sfax", "numj": 2, "nbrp": 5}]',
      output: '[("Tunis", 1)]',
    },
    functionName: "fiches_zero_cas",
    starterCode: `def fiches_zero_cas(fiches):
    # Renvoie la liste des (nomgov, numj) ou nbrp == 0.
    pass
`,
    referenceSolution: `def fiches_zero_cas(fiches):
    return [(f["nomgov"], f["numj"]) for f in fiches if f["nbrp"] == 0]
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [
          [
            { nomgov: "Tunis", numj: 1, nbrp: 0 },
            { nomgov: "Sfax", numj: 2, nbrp: 5 },
          ],
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 10);
      const govs = shuffledSample(FIRST_NAMES, n);
      return [
        govs.map((nomgov, i) => ({
          nomgov,
          numj: i + 1,
          nbrp: Math.random() < 0.3 ? 0 : randomInt(1, 100),
        })),
      ];
    },
  },
  {
    id: "gouvernorats-cas-max",
    topicId: "enregistrements-serie",
    title: "Le(s) gouvernorat(s) le(s) plus touché(s)",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Exercice corrigé 3 (fiches COVID-19)",
    briefing:
      "Même type de fiche (\"nomgov\", \"nbrp\"). Écris la fonction " +
      "gouvernorats_max(fiches) qui renvoie la liste des noms de " +
      "gouvernorats ayant enregistré la valeur maximale de nbrp (plusieurs " +
      "noms si plusieurs fiches sont à égalité).",
    constraints: ["1 ≤ len(fiches) ≤ 100"],
    example: {
      input:
        'fiches = [{"nomgov": "Tunis", "nbrp": 5}, {"nomgov": "Sfax", "nbrp": 9}, ' +
        '{"nomgov": "Gabes", "nbrp": 9}]',
      output: '["Sfax", "Gabes"]',
    },
    functionName: "gouvernorats_max",
    starterCode: `def gouvernorats_max(fiches):
    # Renvoie les noms des gouvernorats ayant la valeur maximale de nbrp.
    pass
`,
    referenceSolution: `def gouvernorats_max(fiches):
    m = fiches[0]["nbrp"]
    for f in fiches:
        if f["nbrp"] > m:
            m = f["nbrp"]
    return [f["nomgov"] for f in fiches if f["nbrp"] == m]
`,
    fixedCases: [
      {
        description: "Exemple (égalité Sfax/Gabes)",
        args: [
          [
            { nomgov: "Tunis", nbrp: 5 },
            { nomgov: "Sfax", nbrp: 9 },
            { nomgov: "Gabes", nbrp: 9 },
          ],
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 8);
      const govs = shuffledSample(FIRST_NAMES, n);
      return [govs.map((nomgov) => ({ nomgov, nbrp: randomInt(0, 20) }))];
    },
  },
  {
    id: "adherent-meilleur-bonus",
    topicId: "enregistrements-serie",
    title: "L'adhérent le mieux récompensé",
    difficulty: 3,
    sourceNote: "Adapté de 11_enregistrements_serie.md — Exercice 5 (ADHERENT, variante maximum)",
    briefing:
      "adherents est une liste d'enregistrements avec les champs \"num\", " +
      '"annee" et "mois" (date d\'adhésion). Reprends le calcul du bonus ' +
      "(ancienneté en mois si elle dépasse 60 mois, sinon 0). Écris la " +
      "fonction meilleur_bonus_numero(adherents, annee_actuelle, mois_actuel) " +
      "qui renvoie le numéro de l'adhérent ayant le bonus le plus élevé " +
      "(le premier en cas d'égalité).",
    constraints: ["1 ≤ len(adherents) ≤ 30"],
    example: {
      input:
        'adherents = [{"num": 1, "annee": 2015, "mois": 1}, {"num": 2, "annee": 2019, "mois": 1}]\n' +
        "annee_actuelle = 2021, mois_actuel = 3",
      output: "1",
    },
    functionName: "meilleur_bonus_numero",
    starterCode: `def meilleur_bonus_numero(adherents, annee_actuelle, mois_actuel):
    # Renvoie le numero de l'adherent au bonus le plus eleve.
    pass
`,
    referenceSolution: `def anciennete(a, annee_actuelle, mois_actuel):
    return (annee_actuelle - a["annee"]) * 12 + (mois_actuel - a["mois"])


def bonus(a, annee_actuelle, mois_actuel):
    anc = anciennete(a, annee_actuelle, mois_actuel)
    if anc > 60:
        return anc
    return 0


def meilleur_bonus_numero(adherents, annee_actuelle, mois_actuel):
    imax = 0
    for i in range(1, len(adherents)):
        if bonus(adherents[i], annee_actuelle, mois_actuel) > bonus(adherents[imax], annee_actuelle, mois_actuel):
            imax = i
    return adherents[imax]["num"]
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [
          [
            { num: 1, annee: 2015, mois: 1 },
            { num: 2, annee: 2019, mois: 1 },
          ],
          2021,
          3,
        ],
      },
    ],
    randomCase: () => {
      const anneeActuelle = randomInt(2015, 2026);
      const moisActuel = randomInt(1, 12);
      const n = randomInt(2, 6);
      const adherents = Array.from({ length: n }, (_, i) => ({
        num: 10000 + i,
        annee: randomInt(2000, anneeActuelle),
        mois: randomInt(1, 12),
      }));
      return [adherents, anneeActuelle, moisActuel];
    },
  },
];
