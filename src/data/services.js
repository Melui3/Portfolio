export const services = [
  {
    id: 'landing-page',
    contactLabel: 'Parler de ma landing page',
    title: 'Landing page',
    price: 'À partir de 400 €',
    range: '400 à 600 €',
    delay: '1 à 2 semaines',
    bestFor: 'Lancer une offre, tester une idée ou envoyer une page claire à des prospects.',
    summary:
      "Une page unique pensée pour expliquer vite, donner confiance et transformer une visite en prise de contact.",
    outcomes: [
      'Une offre plus facile à comprendre',
      'Un lien propre à envoyer en prospection',
      'Un parcours court vers le contact',
    ],
    includes: [
      '1 page complète structurée pour convaincre',
      'Message, sections et appels à l’action clairs',
      'Formulaire ou lien de contact visible',
      'Responsive mobile, tablette et desktop',
      'SEO de base et mise en ligne incluse',
    ],
    deliverables: ['Page en ligne', 'Version mobile', 'Formulaire ou CTA', 'Balises SEO de base'],
  },
  {
    id: 'site-vitrine',
    contactLabel: 'Parler de mon site vitrine',
    title: 'Site vitrine',
    price: 'À partir de 700 €',
    range: '700 à 1 000 €',
    delay: '2 à 4 semaines',
    bestFor: 'Présenter une activité, rassurer avant le premier contact et recevoir plus de demandes qualifiées.',
    summary:
      'Un site complet pour présenter votre activité, vos services, votre histoire et donner confiance avant le premier contact.',
    outcomes: [
      'Une présence crédible pour votre activité',
      'Des services expliqués sans jargon',
      'Un contact plus évident pour vos visiteurs',
    ],
    includes: [
      '3 à 5 pages selon le besoin',
      'Présentation claire de vos services',
      'Parcours pensé pour rassurer et convertir',
      'Formulaire de contact et liens utiles',
      'Responsive, SEO de base et mise en ligne',
    ],
    deliverables: ['Pages principales', 'Navigation claire', 'Formulaire', 'Mise en ligne', 'Accompagnement'],
  },
  {
    id: 'espace-membre',
    contactLabel: 'Parler de mon espace membre',
    title: 'Site avec espace membre',
    price: 'À partir de 1 400 €',
    range: '1 400 à 2 000 €',
    delay: '4 à 6 semaines',
    bestFor: 'Donner accès à des contenus, documents ou espaces réservés à certains utilisateurs.',
    summary:
      'Un site avec connexion pour donner accès à des contenus, documents ou espaces réservés à certains utilisateurs.',
    outcomes: [
      'Un accès réservé plus propre qu’un envoi manuel',
      'Une expérience claire pour les membres',
      'Une base plus facile à faire évoluer',
    ],
    includes: [
      'Connexion et comptes utilisateurs',
      'Pages ou contenus protégés',
      'Parcours pensé pour les membres',
      'Interface claire pour accéder aux contenus',
      'Base technique propre et évolutive',
    ],
    deliverables: ['Connexion', 'Pages privées', 'Interface membre', 'Tests de parcours', 'Mise en ligne'],
  },
  {
    id: 'sur-mesure',
    contactLabel: 'Parler de mon outil sur mesure',
    title: 'Réservation / fonctionnalités avancées',
    price: 'À partir de 2 000 €',
    range: '2 000 à 3 000 €',
    delay: '5 à 8 semaines',
    bestFor: 'Simplifier une organisation, automatiser une demande ou gérer un parcours métier précis.',
    summary:
      'Des fonctionnalités sur mesure pour simplifier une organisation, automatiser une demande ou gérer un parcours plus précis.',
    outcomes: [
      'Moins de gestion répétitive à la main',
      'Un parcours plus fluide pour vos clients',
      'Un outil adapté à votre façon de travailler',
    ],
    includes: [
      'Réservation, demande de devis ou parcours dédié',
      'Interfaces adaptées à votre manière de travailler',
      'Moins de tâches répétitives à gérer à la main',
      'Tests sur les parcours importants',
      'Accompagnement à la prise en main',
    ],
    deliverables: ['Parcours sur mesure', 'Interface dédiée', 'Tests', 'Documentation simple', 'Accompagnement'],
  },
  {
    id: 'identite-visuelle',
    contactLabel: 'Parler de mon identité visuelle',
    title: 'Identité visuelle web',
    price: 'À partir de 250 €',
    range: '250 à 500 €',
    delay: '3 à 7 jours',
    bestFor: 'Avoir une direction visuelle cohérente pour un site, sans demander un logo illustré complexe.',
    summary:
      "Une direction visuelle exploitable pour le web: ambiance, couleurs, typographies et cohérence des supports numériques.",
    outcomes: [
      'Une ambiance cohérente pour le site',
      'Des choix visuels plus faciles à tenir',
      'Une interface qui paraît plus professionnelle',
    ],
    includes: [
      'Palette, typographies et principes visuels',
      'Cohérence entre logo, site et supports',
      'Moodboard et direction d’interface',
      'Conseils d’usage pour rester cohérent',
      'Design d’usage, pas illustration sur mesure',
    ],
    deliverables: ['Palette', 'Typographies', 'Moodboard', 'Direction UI', 'Conseils d’usage'],
  },
]

export const contactUrlForService = (service) => `/contact/?service=${encodeURIComponent(service.id)}`

export const aftercarePoints = [
  {
    title: 'Vos contenus au quotidien',
    text: 'Les textes, photos ou horaires que vous souhaitez modifier vous-même sont identifiés dès le départ. Si une interface de gestion est prévue dans votre projet, vous pouvez mettre à jour ces contenus. Sinon, je prends en charge les changements avec vous.',
  },
  {
    title: 'Un hébergement adapté',
    text: 'Un site de présentation et une application avec comptes utilisateurs n’ont pas les mêmes besoins. Le choix d’hébergement, les services nécessaires et leurs frais récurrents sont à définir avant le lancement, y compris pour un espace de gestion.',
  },
  {
    title: 'Corrections et évolutions',
    text: 'Un bug à corriger et une nouvelle page à créer sont deux demandes différentes. Je prends en charge les interventions techniques. Les conditions du support sont précisées dans le devis ; les ajouts de pages, sections ou fonctionnalités sont chiffrés et validés avant intervention.',
  },
  {
    title: 'Une remise clairement définie',
    text: 'Le devis précise les éléments remis à la livraison et les conditions d’accès au site. Nous identifions les comptes et les services nécessaires pour que vous sachiez ce qui vous est transmis et comment le site pourra évoluer.',
  },
]

export const serviceBoundaries = [
  {
    title: 'Inclus dans l’accompagnement',
    items: [
      'Cadrage du besoin avant le devis',
      'Conseils sur la structure et les contenus',
      'Responsive mobile et desktop',
      'SEO de base pour partir proprement',
      'Mise en ligne et vérifications finales',
      'Support après livraison selon le besoin',
    ],
  },
  {
    title: 'Ce que je ne fais pas',
    items: [
      'Boutiques e-commerce et fonctionnalités de vente en ligne',
      'WordPress, Wix ou templates prêts à remplir',
      'Illustration ou dessin sur mesure',
      'Logo complexe dessiné de zéro',
      'Rédaction complète de tous vos textes',
      'Publicité payante ou gestion réseaux sociaux',
      'Maintenance longue durée sans accord dédié',
    ],
  },
]

export const workflowSteps = [
  {
    num: '01',
    title: 'On discute',
    desc: 'Vous me racontez votre activité, vos clients, vos idées, votre budget et ce que le site doit changer pour vous.',
  },
  {
    num: '02',
    title: 'Je cadre',
    desc: 'Je vous propose une structure, une direction et un devis clair avec les pages, les livrables, le délai et le tarif.',
  },
  {
    num: '03',
    title: 'On construit',
    desc: 'Je conçois et développe le site par étapes, avec des validations régulières sur les choix importants.',
  },
  {
    num: '04',
    title: 'On met en ligne',
    desc: 'Je gère la mise en ligne, les vérifications finales et je reste disponible pour les ajustements après livraison.',
  },
]

export const projectAssurances = [
  {
    title: 'Devis écrit',
    text: 'Le prix, les pages, les livrables et les délais sont posés avant le démarrage.',
  },
  {
    title: 'Périmètre clair',
    text: 'Chaque fonctionnalité importante est cadrée pour éviter les malentendus en cours de projet.',
  },
  {
    title: 'Validations par étapes',
    text: 'Vous validez les grandes directions avant que je parte trop loin dans la production.',
  },
  {
    title: 'Mise en ligne accompagnée',
    text: 'Je ne livre pas juste un dossier: je vous aide à publier et vérifier le site.',
  },
]

export const quoteDetails = [
  'Objectif du site et public visé',
  'Pages et sections prévues',
  'Fonctionnalités incluses',
  'Livrables attendus',
  'Délais estimés',
  'Prix et modalités de paiement',
]

export const faqItems = [
  {
    question: 'Est-ce que je dois arriver avec un cahier des charges complet ?',
    answer:
      'Non. Vous pouvez venir avec une idée floue, des exemples, une activité à expliquer ou juste un besoin. Mon rôle est aussi de vous aider à cadrer le projet.',
  },
  {
    question: 'Est-ce que les prix sont fixes ?',
    answer:
      'Les tarifs sont des points de départ. Le devis final dépend du nombre de pages, des contenus, des fonctionnalités et du niveau d’accompagnement.',
  },
  {
    question: 'Est-ce que tu fais WordPress ?',
    answer:
      'Non. Je préfère créer des sites sur mesure, avec une structure propre et une direction visuelle pensée pour votre besoin.',
  },
  {
    question: 'Est-ce que la mise en ligne est incluse ?',
    answer:
      'Oui, je vous accompagne jusqu’à la mise en ligne. L’objectif est que le site soit réellement utilisable, pas juste livré dans un dossier.',
  },
  {
    question: 'Est-ce que tu peux m’aider si je n’ai pas tous les textes ?',
    answer:
      'Oui, je peux vous aider à structurer les messages et à savoir quoi dire sur chaque page. Je ne remplace pas un rédacteur complet, mais je rends le contenu plus clair.',
  },
  {
    question: 'Comment se passe le paiement ?',
    answer:
      'Les modalités sont précisées dans le devis. En général, un acompte valide le démarrage, puis le solde est réglé à la livraison ou selon les étapes prévues.',
  },
  {
    question: 'Est-ce que je serai propriétaire du site ?',
    answer:
      'Oui, les éléments livrés pour votre projet vous sont remis selon les conditions prévues au devis, après paiement des sommes dues.',
  },
  {
    question: 'Que se passe-t-il si le projet change en cours de route ?',
    answer:
      'On recadre ensemble. Si le changement ajoute du travail important, il fait l’objet d’un ajustement de devis avant d’être réalisé.',
  },
  {
    question: 'Est-ce que le site sera adapté au mobile ?',
    answer:
      'Oui. Le responsive fait partie de chaque offre, parce qu’une grande partie des visiteurs consulte depuis son téléphone.',
  },
]

export const audienceSegments = [
  {
    title: 'Indépendants',
    text: 'Clarifier votre offre, paraître plus crédible et envoyer un lien propre à vos prospects.',
  },
  {
    title: 'Artisans & commerçants',
    text: 'Présenter vos services, vos horaires, votre zone et faciliter les demandes depuis mobile.',
  },
  {
    title: 'Associations',
    text: 'Expliquer votre mission, rassurer les visiteurs et guider vers l’adhésion, le don ou le contact.',
  },
  {
    title: 'Petites entreprises',
    text: 'Structurer votre présence en ligne sans passer par une grosse agence ou un template impersonnel.',
  },
]
