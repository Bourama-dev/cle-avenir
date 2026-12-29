/**
 * Textes publics partagés entre l'application et la génération des pages
 * (tools/prerender-meta.js, exécuté par Node : pas d'import « @/ » ni de JSX ici).
 * `staticText` est le texte lisible sans JavaScript, notamment par les assistants IA.
 */

export const HOME_SEO = {
  title: "CléAvenir | L'orientation avec l'IA pour trouver sa voie",
  description:
    "CléAvenir est la plateforme IA qui aide à trouver sa voie : test d'orientation, fiches métiers, formations et conseils de Cléo, pour lycéens, étudiants et adultes.",
  staticText: {
    h1: 'Trouve ta voie avec CléAvenir',
    intro:
      "CléAvenir est la plateforme IA qui aide à trouver sa voie. Elle s'adresse aux lycéens, aux étudiants et aux personnes en reconversion.",
    sections: [
      {
        title: 'Ton avenir en 3 étapes',
        items: [
          "Passe le test d'orientation : quelques questions sur tes intérêts et tes valeurs, en 5 minutes environ.",
          'Cléo, le conseiller IA, analyse ton profil et tes affinités avec les métiers.',
          'Explore les métiers, les formations et les offres qui te correspondent.',
        ],
      },
    ],
    links: [
      ['/test', 'Passer le test RIASEC'],
      ['/metiers', 'Explorer les métiers'],
      ['/formations', 'Trouver une formation'],
      ['/etablissements', 'Collèges et lycées'],
      ['/faq', 'Questions fréquentes'],
      ['/contact', 'Contact'],
    ],
  },
};

export const TEST_SEO = {
  title: "Test RIASEC en ligne : trouver son orientation | CléAvenir",
  description:
    "Passez le test RIASEC de CléAvenir : 30 questions pour connaître votre profil (réaliste, investigateur, artistique, social…) et découvrir des métiers qui y répondent.",
  staticText: {
    h1: "Test d'orientation RIASEC",
    intro:
      'Le test de CléAvenir compte 30 questions et repose sur le modèle RIASEC de John Holland, qui décrit six profils : réaliste, investigateur, artistique, social, entreprenant et conventionnel.',
    sections: [
      {
        title: 'Ce que donne le test',
        items: [
          'Un code de trois lettres, qui correspond à vos profils dominants.',
          'Des métiers à explorer, en lien avec ce profil.',
          'Un compte est demandé pour voir et garder ses résultats.',
        ],
      },
    ],
    links: [
      ['/', 'Accueil'],
      ['/metiers', 'Explorer les métiers'],
      ['/etablissements', 'Collèges et lycées'],
    ],
  },
};

export const ESTABLISHMENTS_PAGE = {
  path: '/etablissements',
  title: "Outil d'orientation pour collèges et lycées | CléAvenir",
  description:
    "CléAvenir aide les collèges et lycées à suivre l'orientation de leurs élèves : test RIASEC, conseiller IA et tableau de bord pour savoir qui relancer et qui recevoir.",
  h1: "L'outil d'orientation pour les collèges et les lycées",
  intro:
    "Vos élèves passent le test et explorent les métiers avec CléAvenir. Votre équipe voit où en est chacun, et prépare ses entretiens avec des repères concrets.",
  sections: [
    {
      title: 'Ce que votre équipe voit',
      image: {
        src: '/images/etablissements/analyses.webp',
        alt: "Onglet Analyses de l'espace établissement : situation des élèves, progression, participation par niveau et profils dominants",
      },
      items: [
        "Les élèves à relancer, parce qu'ils n'ont pas encore passé le test.",
        'Les élèves à recevoir en priorité, parce que leur profil reste à préciser.',
        'La participation par niveau et son évolution dans le temps.',
        'Les profils RIASEC dominants, les domaines professionnels et les métiers les plus recommandés.',
      ],
    },
    {
      title: "Le suivi de chaque élève",
      image: {
        src: '/images/etablissements/eleves.webp',
        alt: "Onglet Élèves de l'espace établissement, avec des élèves fictifs : niveau, tests passés, profil et premier métier recommandé",
      },
      items: [
        'Le niveau, le nombre de tests passés, le profil et le premier métier recommandé.',
        'Une recherche par élève et un export CSV pour vos réunions.',
        "Un accès pour chaque membre de l'équipe que vous autorisez.",
      ],
    },
    {
      title: 'Ce que vos élèves peuvent faire',
      items: [
        'Passer un test RIASEC de 30 questions.',
        'Explorer des fiches métiers et des formations.',
        "Poser leurs questions à Cléo, le conseiller IA, entre deux rendez-vous d'orientation.",
      ],
    },
    {
      title: 'La mise en place',
      ordered: true,
      items: [
        "Nous créons l'espace de votre établissement et vous recevez un code.",
        "Vos élèves saisissent ce code à l'inscription ou dans leur compte.",
        'Vous suivez leur avancée depuis votre tableau de bord.',
      ],
    },
  ],
  faq: [
    {
      question: "CléAvenir remplace-t-il le psychologue de l'Éducation nationale ou le professeur principal ?",
      answer:
        "Non. CléAvenir donne des repères à croiser avec votre connaissance des élèves. Les entretiens et les décisions d'orientation restent entre les mains de l'équipe, de l'élève et de sa famille.",
    },
    {
      question: "Quelles informations l'établissement voit-il ?",
      answer:
        "Pour les élèves rattachés à votre établissement : leur nom, leur e-mail, leur niveau, le nombre de tests passés, leur profil dominant, le premier métier recommandé et la date du dernier test.",
    },
    {
      question: 'Faut-il installer un logiciel ?',
      answer: "Non. CléAvenir s'utilise dans un navigateur, sur ordinateur, tablette ou téléphone.",
    },
    {
      question: 'Comment demander une démonstration ?',
      answer: "Écrivez-nous depuis la page Contact ou à contact@cleavenir.com, en précisant le nom de votre établissement.",
    },
  ],
};
