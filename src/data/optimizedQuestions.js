/**
 * Test d'orientation RIASEC : 30 questions, 5 par dimension.
 *
 * Règles de rédaction :
 * - une seule activité par question, sinon on ne sait pas à quoi la personne répond ;
 * - des activités concrètes, compréhensibles sans les avoir déjà pratiquées ;
 * - une activité qui relève d'une seule dimension ;
 * - jamais deux questions de suite sur la même dimension.
 *
 * Les identifiants (r11, i11…) diffèrent de ceux de l'ancien test de 27 questions (r1, i1…) :
 * les réponses déjà enregistrées ne peuvent pas être confondues avec celles-ci. Si le sens
 * d'une question change, lui donner un nouvel identifiant.
 *
 * Score d'une dimension : moyenne de ses 5 réponses, de 0 à 100.
 */

const OPTIONS = [
  { text: 'Pas du tout', value: 0   },
  { text: 'Un peu',      value: 33  },
  { text: 'Beaucoup',    value: 66  },
  { text: 'Énormément',  value: 100 },
];

export const optimizedQuestions = [
  // Bloc 1
  { id: 'r11', category: 'R', emoji: '🚲', text: 'Aimeriez-vous réparer un vélo ?', options: OPTIONS },
  { id: 'i11', category: 'I', emoji: '🧪', text: 'Aimeriez-vous faire des expériences dans un laboratoire ?', options: OPTIONS },
  { id: 'a11', category: 'A', emoji: '✏️', text: 'Aimeriez-vous dessiner un personnage ?', options: OPTIONS },
  { id: 's11', category: 'S', emoji: '🧑‍🏫', text: 'Aimeriez-vous aider quelqu’un à comprendre une leçon ?', options: OPTIONS },
  { id: 'e11', category: 'E', emoji: '🚀', text: 'Aimeriez-vous créer votre entreprise ?', options: OPTIONS },
  { id: 'c11', category: 'C', emoji: '💶', text: 'Aimeriez-vous tenir les comptes d’une association ?', options: OPTIONS },
  // Bloc 2
  { id: 's12', category: 'S', emoji: '🧒', text: 'Aimeriez-vous garder de jeunes enfants ?', options: OPTIONS },
  { id: 'c12', category: 'C', emoji: '🗂️', text: 'Aimeriez-vous classer des documents ?', options: OPTIONS },
  { id: 'r12', category: 'R', emoji: '🪚', text: 'Aimeriez-vous construire un meuble en bois ?', options: OPTIONS },
  { id: 'e12', category: 'E', emoji: '🛍️', text: 'Aimeriez-vous vendre un produit à des clients ?', options: OPTIONS },
  { id: 'i12', category: 'I', emoji: '🧬', text: 'Aimeriez-vous étudier le fonctionnement du corps humain ?', options: OPTIONS },
  { id: 'a12', category: 'A', emoji: '📖', text: 'Aimeriez-vous écrire une histoire ?', options: OPTIONS },
  // Bloc 3
  { id: 'e13', category: 'E', emoji: '🧭', text: 'Aimeriez-vous diriger une équipe ?', options: OPTIONS },
  { id: 's13', category: 'S', emoji: '👂', text: 'Aimeriez-vous écouter une personne qui traverse un moment difficile ?', options: OPTIONS },
  { id: 'i13', category: 'I', emoji: '🧮', text: 'Aimeriez-vous résoudre un problème de maths difficile ?', options: OPTIONS },
  { id: 'r13', category: 'R', emoji: '🌱', text: 'Aimeriez-vous cultiver un potager ?', options: OPTIONS },
  { id: 'a13', category: 'A', emoji: '🎭', text: 'Aimeriez-vous jouer un rôle au théâtre ?', options: OPTIONS },
  { id: 'c13', category: 'C', emoji: '🔎', text: 'Aimeriez-vous vérifier qu’un dossier ne contient pas d’erreur ?', options: OPTIONS },
  // Bloc 4
  { id: 'i14', category: 'I', emoji: '🌍', text: 'Aimeriez-vous étudier les causes du changement climatique ?', options: OPTIONS },
  { id: 'r14', category: 'R', emoji: '⚙️', text: 'Aimeriez-vous utiliser les machines d’un atelier ?', options: OPTIONS },
  { id: 'c14', category: 'C', emoji: '📅', text: 'Aimeriez-vous préparer le planning d’une équipe ?', options: OPTIONS },
  { id: 'a14', category: 'A', emoji: '🎵', text: 'Aimeriez-vous composer un morceau de musique ?', options: OPTIONS },
  { id: 's14', category: 'S', emoji: '🩺', text: 'Aimeriez-vous prendre soin d’une personne malade ?', options: OPTIONS },
  { id: 'e14', category: 'E', emoji: '🎤', text: 'Aimeriez-vous convaincre un public de soutenir votre projet ?', options: OPTIONS },
  // Bloc 5
  { id: 'a15', category: 'A', emoji: '🛋️', text: 'Aimeriez-vous imaginer la décoration d’un lieu ?', options: OPTIONS },
  { id: 'i15', category: 'I', emoji: '🔭', text: 'Aimeriez-vous lire un article sur une découverte scientifique ?', options: OPTIONS },
  { id: 'e15', category: 'E', emoji: '💬', text: 'Aimeriez-vous négocier un contrat ?', options: OPTIONS },
  { id: 'r15', category: 'R', emoji: '🔌', text: 'Aimeriez-vous installer l’électricité dans une maison ?', options: OPTIONS },
  { id: 'c15', category: 'C', emoji: '📊', text: 'Aimeriez-vous mettre à jour un tableau de chiffres ?', options: OPTIONS },
  { id: 's15', category: 'S', emoji: '🤝', text: 'Aimeriez-vous animer un atelier pour des personnes âgées ?', options: OPTIONS },
];

/**
 * Question finale, posée seulement quand les premières dimensions sont trop proches
 * pour être départagées par les 30 réponses.
 */
export const TIEBREAK_ACTIVITIES = {
  R: { emoji: '🛠️', text: 'Travailler de mes mains' },
  I: { emoji: '🔬', text: 'Comprendre un phénomène' },
  A: { emoji: '🎨', text: 'Créer une œuvre' },
  S: { emoji: '🤝', text: 'Aider quelqu’un' },
  E: { emoji: '🚀', text: 'Diriger un projet' },
  C: { emoji: '🗂️', text: 'Organiser des informations' },
};

/**
 * Returns the max possible raw score per RIASEC category,
 * computed dynamically from the questions array.
 *
 * Formula: n_questions_in_category × max_option_value (100)
 *
 * Usage in scoring:
 *   normalizedScore[cat] = (rawScore[cat] / MAX_POSSIBLE[cat]) * 100
 */
export const RIASEC_MAX_POSSIBLE = (() => {
  const maxOptionValue = Math.max(...OPTIONS.map(o => o.value)); // 100
  const counts = {};
  optimizedQuestions.forEach(q => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });
  const result = {};
  Object.entries(counts).forEach(([cat, n]) => {
    result[cat] = n * maxOptionValue;
  });
  return result;
})();

/**
 * RIASEC dimension metadata used for display across the app.
 */
export const RIASEC_META = {
  R: {
    label: 'Réaliste',
    color: 'bg-orange-500',
    colorHex: '#f97316',
    textColor: 'text-orange-600',
    bgLight: 'bg-orange-50',
    borderLight: 'border-orange-200',
    description: 'Vous aimez le concret, les travaux pratiques et les métiers techniques. Habile et pragmatique, vous préférez agir plutôt que théoriser.',
    traits: ['Sens pratique', 'Habileté manuelle', 'Esprit technique'],
    metiers: ['Mécanicien', 'Électricien', 'Ingénieur BTP', 'Chirurgien'],
  },
  I: {
    label: 'Investigateur',
    color: 'bg-blue-500',
    colorHex: '#3b82f6',
    textColor: 'text-blue-600',
    bgLight: 'bg-blue-50',
    borderLight: 'border-blue-200',
    description: 'Curieux et analytique, vous aimez comprendre le monde par la réflexion et la recherche. Vous excellez dans les domaines scientifiques.',
    traits: ['Esprit analytique', 'Curiosité intellectuelle', 'Rigueur scientifique'],
    metiers: ['Chercheur', 'Data Scientist', 'Médecin', 'Ingénieur logiciel'],
  },
  A: {
    label: 'Artistique',
    color: 'bg-purple-500',
    colorHex: '#a855f7',
    textColor: 'text-purple-600',
    bgLight: 'bg-purple-50',
    borderLight: 'border-purple-200',
    description: "Créatif et expressif, vous aimez imaginer, créer et travailler avec liberté. Vous êtes sensible à l'esthétique et à l'originalité.",
    traits: ['Créativité', 'Sensibilité esthétique', 'Expression personnelle'],
    metiers: ['Graphiste', 'Architecte', 'Journaliste', 'Designer UX'],
  },
  S: {
    label: 'Social',
    color: 'bg-green-500',
    colorHex: '#22c55e',
    textColor: 'text-green-600',
    bgLight: 'bg-green-50',
    borderLight: 'border-green-200',
    description: 'Empathique et communicatif, vous aimez aider, enseigner et collaborer. Vous vous épanouissez dans les métiers de relation humaine.',
    traits: ['Empathie', 'Communication', 'Esprit d\'équipe'],
    metiers: ['Enseignant', 'Infirmier', 'Psychologue', 'Assistant social'],
  },
  E: {
    label: 'Entreprenant',
    color: 'bg-red-500',
    colorHex: '#ef4444',
    textColor: 'text-red-600',
    bgLight: 'bg-red-50',
    borderLight: 'border-red-200',
    description: 'Ambitieux et persuasif, vous aimez diriger, convaincre et prendre des décisions. Vous vous épanouissez dans le management et l\'entrepreneuriat.',
    traits: ['Leadership', 'Force de persuasion', 'Ambition'],
    metiers: ['Manager', 'Commercial', 'Entrepreneur', 'Avocat'],
  },
  C: {
    label: 'Conventionnel',
    color: 'bg-amber-500',
    colorHex: '#f59e0b',
    textColor: 'text-amber-600',
    bgLight: 'bg-amber-50',
    borderLight: 'border-amber-200',
    description: "Rigoureux et méthodique, vous aimez l'ordre, la précision et les procédures claires. Vous excellez dans les métiers administratifs et organisationnels.",
    traits: ['Rigueur', 'Organisation', 'Fiabilité'],
    metiers: ['Comptable', 'Contrôleur de gestion', 'Analyste financier', 'Logisticien'],
  },
};
