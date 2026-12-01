import { FIRST_NAMES, pick, randomFloat, randomInt, shuffledSample } from "../../lib/random";
import type { Exercise } from "./types";

export const enregistrementsExercises: Exercise[] = [
  {
    id: "rectangle-surface",
    topicId: "enregistrements",
    title: "La surface du rectangle",
    difficulty: 1,
    sourceNote: "Adapté de 04_enregistrements.md — enregistrement RECTANGLE",
    briefing:
      "Un rectangle est représenté par un enregistrement (dictionnaire Python) avec " +
      'les champs "longueur" et "largeur". Écris la fonction surface(rectangle) ' +
      "qui renvoie son aire.",
    expectsLoop: false,
    constraints: ["0 < longueur ≤ 500", "0 < largeur ≤ 500"],
    example: {
      input: 'rectangle = {"longueur": 5, "largeur": 3}',
      output: "15",
    },
    functionName: "surface",
    starterCode: `def surface(rectangle):
    # Renvoie l'aire du rectangle (champs "longueur" et "largeur").
    pass
`,
    referenceSolution: `def surface(rectangle):
    return rectangle["longueur"] * rectangle["largeur"]
`,
    fixedCases: [
      { description: "Exemple du cours", args: [{ longueur: 5, largeur: 3 }] },
    ],
    randomCase: () => [
      { longueur: randomFloat(1, 500, 1), largeur: randomFloat(1, 500, 1) },
    ],
  },
  {
    id: "rectangle-perimetre",
    topicId: "enregistrements",
    title: "Le périmètre du rectangle",
    difficulty: 1,
    sourceNote: "Adapté de 04_enregistrements.md — enregistrement RECTANGLE",
    briefing:
      "Même enregistrement rectangle (champs \"longueur\" et \"largeur\"). " +
      "Écris la fonction perimetre(rectangle) qui renvoie son périmètre.",
    expectsLoop: false,
    constraints: ["0 < longueur ≤ 500", "0 < largeur ≤ 500"],
    example: { input: 'rectangle = {"longueur": 5, "largeur": 3}', output: "16" },
    functionName: "perimetre",
    starterCode: `def perimetre(rectangle):
    # Renvoie le perimetre du rectangle.
    pass
`,
    referenceSolution: `def perimetre(rectangle):
    return 2 * (rectangle["longueur"] + rectangle["largeur"])
`,
    fixedCases: [{ description: "Exemple", args: [{ longueur: 5, largeur: 3 }] }],
    randomCase: () => [
      { longueur: randomFloat(1, 500, 1), largeur: randomFloat(1, 500, 1) },
    ],
  },
  {
    id: "moyenne-classe",
    topicId: "enregistrements",
    title: "La moyenne de la classe",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Exercice 4 (ETUDIANT)",
    briefing:
      "etudiants est une liste d'enregistrements avec les champs \"nom\" et " +
      '"note". Écris la fonction moyenne(etudiants) qui renvoie la moyenne ' +
      "de la classe (moyenne de toutes les notes).",
    constraints: ["1 ≤ len(etudiants) ≤ 40", "0 ≤ note ≤ 20"],
    example: {
      input: 'etudiants = [{"nom": "Ali", "note": 12}, {"nom": "Rim", "note": 16}]',
      output: "14.0",
    },
    functionName: "moyenne",
    starterCode: `def moyenne(etudiants):
    # Renvoie la moyenne des notes de la classe.
    pass
`,
    referenceSolution: `def moyenne(etudiants):
    s = 0
    for e in etudiants:
        s = s + e["note"]
    return s / len(etudiants)
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [[{ nom: "Ali", note: 12 }, { nom: "Rim", note: 16 }]],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 10);
      const names = shuffledSample(FIRST_NAMES, Math.min(n, FIRST_NAMES.length));
      const etudiants = Array.from({ length: n }, (_, i) => ({
        nom: names[i % names.length],
        note: randomFloat(0, 20, 2),
      }));
      return [etudiants];
    },
  },
  {
    id: "livre-valide",
    topicId: "enregistrements",
    title: "Un livre bien rempli",
    difficulty: 1,
    sourceNote: "Adapté de 04_enregistrements.md — Document 10, Exercice 1 (Livre)",
    briefing:
      'Un livre est un enregistrement avec les champs "titre" (chaîne), ' +
      '"nbpages" (entier) et "prix" (réel). Écris la fonction livre_valide(livre) ' +
      "qui renvoie True si le titre n'est pas vide, le nombre de pages est " +
      "strictement positif et le prix est positif ou nul, False sinon.",
    expectsLoop: false,
    constraints: ["nbpages est un entier", "prix est un réel"],
    example: {
      input: 'livre = {"titre": "Les Misérables", "nbpages": 500, "prix": 25.0}',
      output: "True",
    },
    functionName: "livre_valide",
    starterCode: `def livre_valide(livre):
    # Renvoie True si le livre respecte les contraintes, False sinon.
    pass
`,
    referenceSolution: `def livre_valide(livre):
    return livre["titre"] != "" and livre["nbpages"] > 0 and livre["prix"] >= 0
`,
    fixedCases: [
      { description: "Valide", args: [{ titre: "Les Misérables", nbpages: 500, prix: 25.0 }] },
      { description: "Titre vide", args: [{ titre: "", nbpages: 500, prix: 25.0 }] },
      { description: "Pages négatives", args: [{ titre: "X", nbpages: -1, prix: 10 }] },
    ],
    randomCase: () => {
      const valide = Math.random() < 0.5;
      return [
        {
          titre: valide ? pick(FIRST_NAMES) : "",
          nbpages: valide ? randomInt(1, 2000) : randomInt(-50, 0),
          prix: randomFloat(0, 200, 2),
        },
      ];
    },
  },
  {
    id: "personne-age-approx",
    topicId: "enregistrements",
    title: "L'âge approximatif",
    difficulty: 1,
    sourceNote: "Adapté de 04_enregistrements.md — Document 10, Exercice 3 (Personne/Date)",
    briefing:
      'Une personne est un enregistrement avec un champ "nom" et un champ ' +
      '"datenaiss" qui est lui-même un enregistrement avec un champ "annee". ' +
      "Écris la fonction age_approx(personne, annee_courante) qui renvoie " +
      "l'âge approximatif (annee_courante − année de naissance).",
    expectsLoop: false,
    constraints: ["1900 ≤ annee de naissance ≤ annee_courante"],
    example: {
      input:
        'personne = {"nom": "Nour", "datenaiss": {"jour": 27, "mois": 11, "annee": 1983}}\n' +
        "annee_courante = 2026",
      output: "43",
    },
    functionName: "age_approx",
    starterCode: `def age_approx(personne, annee_courante):
    # Renvoie annee_courante - annee de naissance.
    pass
`,
    referenceSolution: `def age_approx(personne, annee_courante):
    return annee_courante - personne["datenaiss"]["annee"]
`,
    fixedCases: [
      {
        description: "Exemple du cours",
        args: [{ nom: "Nour", datenaiss: { jour: 27, mois: 11, annee: 1983 } }, 2026],
      },
    ],
    randomCase: () => {
      const anneeCourante = randomInt(2000, 2026);
      const annee = randomInt(1930, anneeCourante);
      return [
        { nom: pick(FIRST_NAMES), datenaiss: { jour: randomInt(1, 28), mois: randomInt(1, 12), annee } },
        anneeCourante,
      ];
    },
  },
  {
    id: "bibliotheque-chercher-livre",
    topicId: "enregistrements",
    title: "Chercher un livre à la bibliothèque",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Document 10, Exercice corrigé 1 (Rechercher)",
    briefing:
      'livres est une liste d\'enregistrements avec au moins le champ "titre". ' +
      "Écris la fonction chercher_livre(livres, titre) qui renvoie l'indice " +
      "du premier livre ayant ce titre, ou -1 si aucun livre ne correspond.",
    constraints: ["0 ≤ len(livres) ≤ 30"],
    example: {
      input: 'livres = [{"titre": "A"}, {"titre": "B"}], titre = "B"',
      output: "1",
    },
    functionName: "chercher_livre",
    starterCode: `def chercher_livre(livres, titre):
    # Renvoie l'indice du livre ayant ce titre, ou -1 si absent.
    pass
`,
    referenceSolution: `def chercher_livre(livres, titre):
    for i in range(len(livres)):
        if livres[i]["titre"] == titre:
            return i
    return -1
`,
    fixedCases: [
      { description: "Trouvé", args: [[{ titre: "A" }, { titre: "B" }], "B"] },
      { description: "Absent", args: [[{ titre: "A" }, { titre: "B" }], "C"] },
    ],
    randomCase: () => {
      const n = randomInt(2, 8);
      const titres = shuffledSample(FIRST_NAMES, n);
      const livres = titres.map((titre) => ({ titre }));
      const existant = Math.random() < 0.5;
      const titre = existant ? titres[randomInt(0, n - 1)] : "Zzz";
      return [livres, titre];
    },
  },
  {
    id: "bibliotheque-disponibilites-apres-emprunt",
    topicId: "enregistrements",
    title: "Après l'emprunt",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Document 10, Exercice corrigé 1 (Emprunter)",
    briefing:
      'livres est une liste d\'enregistrements avec les champs "titre" et ' +
      '"disponible" (booléen). Écris la fonction ' +
      "disponible_apres_emprunt(livres, titre) qui simule l'emprunt du " +
      "premier livre disponible ayant ce titre (son champ disponible passe à " +
      "False) et renvoie la liste des disponibilités (dans l'ordre de " +
      "livres) après cette tentative d'emprunt. Si aucun livre disponible ne " +
      "correspond, rien ne change.",
    constraints: ["1 ≤ len(livres) ≤ 20"],
    example: {
      input:
        'livres = [{"titre": "A", "disponible": True}, {"titre": "B", "disponible": True}]\n' +
        'titre = "A"',
      output: "[False, True]",
    },
    functionName: "disponible_apres_emprunt",
    starterCode: `def disponible_apres_emprunt(livres, titre):
    # Simule l'emprunt du premier livre disponible de ce titre et renvoie
    # la liste des disponibilites apres la tentative.
    pass
`,
    referenceSolution: `def disponible_apres_emprunt(livres, titre):
    resultat = []
    emprunte = False
    for l in livres:
        d = dict(l)
        if d["titre"] == titre and d["disponible"] and not emprunte:
            d["disponible"] = False
            emprunte = True
        resultat.append(d["disponible"])
    return resultat
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [
          [
            { titre: "A", disponible: true },
            { titre: "B", disponible: true },
          ],
          "A",
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(2, 8);
      const titres = shuffledSample(FIRST_NAMES, n);
      const livres = titres.map((titre) => ({ titre, disponible: Math.random() < 0.7 }));
      const titre = titres[randomInt(0, n - 1)];
      return [livres, titre];
    },
  },
  {
    id: "employes-pourcentage-grade",
    topicId: "enregistrements",
    title: "Le pourcentage par grade",
    difficulty: 2,
    sourceNote: "Adapté de 04_enregistrements.md — Activité 4 (Gestion des employés)",
    briefing:
      'employes est une liste d\'enregistrements avec un champ "grade" ' +
      '(une chaîne parmi "G1", "G2", "G3", "G4"). Écris la fonction ' +
      "pourcentage_grade(employes, grade) qui renvoie le pourcentage " +
      "d'employés ayant ce grade par rapport au nombre total d'employés.",
    constraints: ["1 ≤ len(employes) ≤ 120"],
    example: {
      input:
        'employes = [{"grade": "G1"}, {"grade": "G2"}, {"grade": "G1"}, {"grade": "G1"}]\n' +
        'grade = "G1"',
      output: "75.0",
    },
    functionName: "pourcentage_grade",
    tolerance: 1e-6,
    starterCode: `def pourcentage_grade(employes, grade):
    # Renvoie le pourcentage d'employes ayant ce grade.
    pass
`,
    referenceSolution: `def pourcentage_grade(employes, grade):
    nb = 0
    for e in employes:
        if e["grade"] == grade:
            nb = nb + 1
    return (nb * 100) / len(employes)
`,
    fixedCases: [
      {
        description: "Exemple",
        args: [
          [{ grade: "G1" }, { grade: "G2" }, { grade: "G1" }, { grade: "G1" }],
          "G1",
        ],
      },
    ],
    randomCase: () => {
      const n = randomInt(4, 20);
      const grades = ["G1", "G2", "G3", "G4"];
      const employes = Array.from({ length: n }, () => ({ grade: pick(grades) }));
      return [employes, pick(grades)];
    },
  },
];
