/**
 * Pages légales — mentions légales, conditions générales, politique de
 * confidentialité, accord de sous-traitance, suppression du compte, cookies.
 *
 * PROVISOIRE : les informations d'identité de l'éditeur (raison sociale, SIREN,
 * siège, hébergeur…) sont des marqueurs « [À COMPLÉTER] ». Ne rien inventer
 * (§12) : ces champs doivent être renseignés avant toute mise en ligne réelle.
 *
 * `lastUpdated` : à mettre à jour à chaque modification de fond.
 */

export interface LegalSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalPage {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

const TODO = "[À COMPLÉTER]";

export const legalIdentity = {
  publisher: TODO, // raison sociale
  legalForm: TODO, // forme juridique
  capital: TODO, // capital social
  siren: TODO,
  rcs: TODO, // ville du greffe
  vatNumber: TODO, // TVA intracommunautaire
  headOffice: TODO, // adresse du siège
  publicationDirector: TODO, // directeur de la publication (nom, qualité)
  contactEmail: "bonjour@velekya.fr",
  /**
   * Hébergeur (LCEN art. 6) : Oracle Cloud Infrastructure, région Paris ou
   * Marseille. Reprendre l'entité, l'adresse et le téléphone indiqués dans le
   * contrat Oracle (à remplacer par le VPS France le jour de la migration).
   */
  host: {
    name: TODO,
    address: TODO,
    phone: TODO,
  },
  /** Contact « données personnelles » (aucun DPO désigné à ce jour). */
  privacyEmail: "confidentialite@velekya.fr",
} as const;

/**
 * Prestataires qui traitent des données personnelles pour Velekya (sous-traitants
 * au sens du RGPD). Même liste dans la politique de confidentialité et dans
 * l'accord de sous-traitance. Vérifié le 2026-12-02 sur leurs pages publiques
 * (détail et sources : DEPLOYMENT.md §11) :
 * - Oracle : DPA Oracle Services ; données dans la région choisie (Paris /
 *   Marseille) ; accès du support hors UE possible → BCR-p + CCT.
 * - Brevo : DPA = annexe 3 des CGU ; hébergement UE (OVHcloud FR/DE, Google
 *   Cloud BE).
 * - Stripe : DPA avec Stripe Payments Europe Ltd (Irlande) ; transferts vers
 *   Stripe, LLC (DPF) ; aussi responsable de traitement pour ses propres
 *   obligations (fraude, réglementation).
 * - Twilio : DPA ; DPF + CCT ; région Irlande (IE1) disponible pour les SMS.
 * - Meta : WhatsApp Ireland sous-traitant, transferts vers WhatsApp LLC / Meta
 *   Platforms, Inc. (DPF). Instagram : pas de conditions de sous-traitance
 *   propres trouvées.
 * - Expo (650 Industries, Inc.) : CCT module 2 dans ses CGU, se déclare DPF ;
 *   ne garde pas le contenu des notifications après envoi.
 */
export const subprocessors: readonly LegalSection[] = [
  {
    heading: "Oracle — hébergement",
    paragraphs: [
      "Héberge le site, l'application, la base de données et les sauvegardes, dans un centre de données situé en France.",
    ],
  },
  {
    heading: "Brevo — emails",
    paragraphs: [
      "Envoie les emails (lien de connexion, devis, factures, réponses de l'assistant) et reçoit les emails adressés à votre assistant. Données traitées dans l'Union européenne.",
    ],
  },
  {
    heading: "Stripe — paiement",
    paragraphs: [
      "Encaisse les paiements et conserve la carte bancaire si vous l'enregistrez. Velekya ne voit jamais le numéro de la carte. Stripe traite aussi certaines données pour son propre compte, pour lutter contre la fraude et respecter ses obligations légales. Certaines données peuvent être traitées aux États-Unis.",
    ],
  },
  {
    heading: "Twilio — SMS et appels",
    paragraphs: [
      "Reçoit et envoie les SMS et les appels adressés à votre assistant, si vous avez choisi ces moyens de contact. Certaines données peuvent être traitées aux États-Unis.",
    ],
  },
  {
    heading: "Meta — WhatsApp et Instagram",
    paragraphs: [
      "Achemine les messages WhatsApp et Instagram adressés à votre assistant, si vous avez choisi ces moyens de contact. Certaines données peuvent être traitées aux États-Unis.",
    ],
  },
  {
    heading: "Expo — notifications de l'application",
    paragraphs: [
      "Achemine les notifications vers votre téléphone, avec Apple et Google. Une notification contient un titre et, pour une demande à valider, un extrait de 140 caractères au plus. Expo ne la conserve pas après l'envoi. Traitement aux États-Unis.",
    ],
  },
];

export const mentionsLegales: LegalPage = {
  title: "Mentions légales",
  intro:
    "Informations sur l'éditeur du site et de l'application, et sur leur hébergeur, conformément à la loi pour la confiance dans l'économie numérique.",
  lastUpdated: "2026-12-02",
  sections: [
    {
      heading: "Éditeur",
      paragraphs: [
        `Le site velekya.fr et l'application Velekya sont édités par ${legalIdentity.publisher}, ${legalIdentity.legalForm} au capital de ${legalIdentity.capital}, dont le siège social est situé ${legalIdentity.headOffice}.`,
        `Immatriculée au registre du commerce et des sociétés de ${legalIdentity.rcs} sous le numéro ${legalIdentity.siren}. Numéro de TVA intracommunautaire : ${legalIdentity.vatNumber}.`,
        `Directeur de la publication : ${legalIdentity.publicationDirector}. Contact : ${legalIdentity.contactEmail}.`,
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        `Le site, l'application et leurs données sont hébergés en France par ${legalIdentity.host.name}, ${legalIdentity.host.address}, téléphone : ${legalIdentity.host.phone}.`,
        "Les prestataires qui interviennent pour les emails, le paiement, les SMS, les messageries et les notifications sont listés dans notre politique de confidentialité.",
      ],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "La marque Velekya, son logo et l'ensemble des contenus du site et de l'application (textes, visuels, mise en forme) sont protégés. Toute reproduction ou réutilisation sans autorisation écrite est interdite.",
      ],
    },
    {
      heading: "Données personnelles et cookies",
      paragraphs: [
        "La façon dont nous traitons vos données est décrite dans la politique de confidentialité. Le site n'utilise que des cookies nécessaires à son fonctionnement : le détail figure sur la page « Cookies ».",
      ],
    },
    {
      heading: "Nous joindre",
      paragraphs: [
        `Pour toute question sur le site ou son contenu, écrivez à ${legalIdentity.contactEmail}, ou utilisez le bouton « Parler à un humain » en bas de chaque page.`,
      ],
    },
  ],
};

/** Durée de l'essai gratuit de la formule prête à l'emploi (`CATALOG_TRIAL_DAYS` côté serveur). */
const TRIAL_DAYS = 14;

export const conditionsGenerales: LegalPage = {
  title: "Conditions générales de vente et d'utilisation",
  intro:
    "Ces conditions encadrent la préparation, la mise à disposition et l'utilisation d'un employé virtuel Velekya, que vous choisissiez une formule prête à l'emploi ou sur mesure. En souscrivant, ou en acceptant un devis, vous les acceptez.",
  lastUpdated: "2026-12-02",
  sections: [
    {
      heading: "Objet",
      paragraphs: [
        "Velekya prépare, met à disposition et entretient pour votre entreprise un assistant qui répond à vos clients, prend des rendez-vous et gère des demandes courantes selon la fiche de poste convenue avec vous.",
        "Le périmètre exact — ce que l'assistant sait faire, ce qu'il ne fait pas — figure sur votre devis ou sur la fiche de la formule choisie.",
        "Le service est réservé aux professionnels : entreprises, indépendants, professions libérales, associations. Il est souscrit pour les besoins de votre activité.",
      ],
    },
    {
      heading: "Souscription et devis",
      paragraphs: [
        "Pour une formule prête à l'emploi, le contrat prend effet à la souscription en ligne. Pour un assistant sur mesure, il prend effet à l'acceptation du devis, horodatée et conservée à titre de preuve.",
        "Le devis précise les frais de mise en service, l'abonnement mensuel, le délai de mise en service et ce qui est explicitement hors périmètre.",
      ],
    },
    {
      heading: "Essai gratuit",
      paragraphs: [
        `La formule prête à l'emploi commence par ${TRIAL_DAYS} jours d'essai gratuit. Aucune carte bancaire n'est demandée pour commencer.`,
        "Pendant l'essai, votre assistant travaille comme pendant l'abonnement. La date de fin de l'essai est affichée dans « Mon compte » et dans « Mes documents ».",
        "Si vous résiliez avant la fin de l'essai, vous ne payez rien : votre assistant continue jusqu'à la fin de l'essai, puis il s'arrête. Sinon, l'abonnement se poursuit et la première facture mensuelle est émise le jour où l'essai se termine.",
        "Un assistant sur mesure n'a pas d'essai : il est préparé pour vous à partir du devis accepté.",
      ],
    },
    {
      heading: "Prix et paiement",
      paragraphs: [
        "Les prix affichés sont mensuels et toutes taxes comprises. Le paiement s'effectue par carte bancaire.",
        "Vous pouvez enregistrer une carte depuis votre espace : chaque facture mensuelle est alors prélevée sur cette carte le jour de son émission, et vous recevez la facture par email. Sans carte enregistrée, ou si le prélèvement n'aboutit pas, vous êtes prévenu et vous réglez la facture depuis votre espace. Vous pouvez retirer ou remplacer la carte à tout moment ; nous ne conservons jamais son numéro, seulement les références de notre prestataire de paiement.",
        "Les factures sont numérotées de façon séquentielle et ne sont jamais modifiées après émission : une erreur est corrigée par un avoir.",
      ],
    },
    {
      heading: "Durée et résiliation",
      paragraphs: [
        "L'abonnement est sans engagement de durée. Vous pouvez résilier à tout moment depuis « Mon compte », en un clic, sans pénalité ni préavis. Plus aucune facture n'est émise après la résiliation.",
        "Le service reste actif jusqu'à la fin de la période déjà payée, ou jusqu'à la fin de l'essai. Votre assistant est alors mis en pause. Si une facture reste impayée au moment de la résiliation, ou si vous supprimez votre compte, le service s'arrête tout de suite.",
        "Après la fin du service, vos données restent consultables et exportables depuis « Mon compte » pendant 30 jours, puis elles sont effacées. Les documents comptables (factures, avoirs, devis acceptés) sont conservés le temps imposé par la loi.",
        "Vous pouvez souscrire de nouveau à tout moment.",
      ],
    },
    {
      heading: "Votre compte",
      paragraphs: [
        "Vous vous connectez avec un lien envoyé à votre adresse email, sans mot de passe. Gardez l'accès à cette boîte email pour vous : quiconque y accède peut se connecter à votre espace.",
        "Le titulaire du compte gère le contrat, la carte enregistrée, la résiliation et la suppression du compte. Il est responsable des personnes de son entreprise à qui il donne accès à l'espace.",
        "Si vous pensez qu'une personne non autorisée s'est connectée, écrivez-nous tout de suite : nous coupons les connexions en cours.",
      ],
    },
    {
      heading: "Bon usage du service",
      paragraphs: [
        "Votre assistant sert à répondre aux personnes qui contactent votre entreprise. Il ne doit pas servir à envoyer des messages non sollicités, à tromper vos clients, à diffuser des contenus illicites ou à collecter des informations sans rapport avec votre activité.",
        "Vous ne cherchez pas à perturber le service, à accéder aux données d'une autre entreprise ou à contourner les protections mises en place.",
      ],
    },
    {
      heading: "Suspension",
      paragraphs: [
        "En cas de manquement grave à ces conditions, ou de facture impayée malgré nos relances, nous pouvons mettre votre assistant en pause. Nous vous prévenons d'abord par email et vous laissons le temps de régulariser, sauf urgence (atteinte à la sécurité du service ou à vos clients).",
        "Votre assistant reprend dès que la situation est réglée. Vos données ne sont pas effacées pendant une suspension.",
      ],
    },
    {
      heading: "Vos données et celles de vos clients",
      paragraphs: [
        "Les informations que vous nous confiez et les échanges de votre assistant avec vos clients vous appartiennent. Nous ne les utilisons que pour faire fonctionner votre assistant, jamais pour autre chose.",
        "Pour les données de vos clients, Velekya agit comme sous-traitant au sens du RGPD, pour votre compte et selon vos instructions, dans les conditions de l'accord de sous-traitance des données, qui fait partie des présentes conditions.",
        "Vous pouvez exporter toutes vos données à tout moment depuis « Mon compte », et supprimer votre compte depuis le même écran.",
      ],
    },
    {
      heading: "Engagements de Velekya",
      paragraphs: [
        "Nous mettons tout en œuvre pour que votre assistant soit disponible en continu. En cas d'incident, nous vous informons et nous rétablissons le service au plus vite.",
        "Votre assistant ne prétend jamais être un humain lorsqu'un client le lui demande, et il transmet à votre équipe tout ce dont il n'est pas sûr.",
      ],
    },
    {
      heading: "Vos engagements",
      paragraphs: [
        "Vous fournissez des informations exactes sur votre activité et vous n'utilisez pas le service à des fins illicites. Vous restez responsable des réponses que votre assistant apporte dans le cadre de la fiche de poste que vous avez validée.",
      ],
    },
    {
      heading: "Propriété",
      paragraphs: [
        "Le service Velekya, son site, son application et leurs contenus restent la propriété de Velekya. Votre abonnement vous donne le droit de les utiliser pour votre entreprise, pendant la durée du contrat.",
      ],
    },
    {
      heading: "Responsabilité",
      paragraphs: [
        "La responsabilité de Velekya est limitée aux sommes versées au titre des trois derniers mois. Nous ne sommes pas responsables des conséquences d'informations erronées que vous nous auriez transmises.",
      ],
    },
    {
      heading: "Modification des conditions",
      paragraphs: [
        "Si nous modifions ces conditions, nous vous prévenons par email au moins 30 jours avant leur entrée en vigueur. Si elles ne vous conviennent pas, vous pouvez résilier sans frais avant cette date.",
      ],
    },
    {
      heading: "Réclamations et litiges",
      paragraphs: [
        `Pour toute réclamation, écrivez à ${legalIdentity.contactEmail}. Nous vous répondons et cherchons d'abord une solution amiable.`,
        `Ces conditions sont soumises au droit français. À défaut d'accord amiable, tout litige relève des tribunaux compétents du ressort du siège de ${legalIdentity.publisher} (${legalIdentity.headOffice}).`,
      ],
    },
  ],
};

export const politiqueConfidentialite: LegalPage = {
  title: "Politique de confidentialité",
  intro:
    "Quelles données nous traitons, pourquoi, combien de temps, avec quels prestataires, et comment exercer vos droits. Elle vaut pour le site velekya.fr et pour l'application Velekya.",
  lastUpdated: "2026-12-02",
  sections: [
    {
      heading: "Qui est responsable",
      paragraphs: [
        `${legalIdentity.publisher} (« Velekya »), ${legalIdentity.headOffice}, est responsable des données de ses clients, de leurs équipes et des personnes qui demandent un devis.`,
        "Pour les personnes qui contactent votre entreprise par l'intermédiaire de votre assistant (vos clients), c'est votre entreprise qui est responsable. Velekya agit alors comme sous-traitant, pour votre compte et selon vos instructions, dans les conditions de l'accord de sous-traitance.",
        `Contact pour toute question sur vos données : ${legalIdentity.privacyEmail}.`,
      ],
    },
    {
      heading: "Les données que nous traitons",
      paragraphs: [
        "Votre compte : votre nom, votre adresse email, votre numéro de téléphone, les informations sur votre établissement, les personnes de votre équipe que vous invitez.",
        "Votre contrat : devis, preuve d'acceptation (nom saisi, date et heure, adresse IP), factures, avoirs, paiements. Si vous enregistrez une carte, nous ne gardons que sa marque, ses 4 derniers chiffres et sa date d'expiration ; le numéro reste chez notre prestataire de paiement.",
        "Le travail de votre assistant : sa fiche de poste, vos consignes, vos réponses aux demandes qu'il vous transmet, ses horaires, et les échanges avec vos clients (nom, coordonnées, messages, rendez-vous).",
        "Si vous demandez un devis : vos réponses au questionnaire et vos coordonnées.",
        "Si vous utilisez l'application : un identifiant de notification pour votre téléphone, et vos réglages de notification.",
        "Pour la sécurité : la date de vos connexions et un journal des actions importantes (souscription, résiliation, suppression), sans contenu personnel en clair.",
        "Nous ne collectons ni votre position, ni vos contacts, ni vos photos. Nous n'utilisons ni publicité, ni outil de mesure d'audience, ni suivi d'un site à l'autre.",
      ],
    },
    {
      heading: "Pourquoi, et sur quelle base",
      paragraphs: [
        "Pour faire fonctionner votre compte et votre assistant, vous envoyer vos liens de connexion, vos notifications et répondre à vos questions : c'est nécessaire à l'exécution de notre contrat.",
        "Pour préparer et vous envoyer un devis, puis le relancer : ce sont des mesures préalables au contrat, que vous avez demandées.",
        "Pour établir les factures et les conserver : c'est une obligation légale.",
        "Pour sécuriser le service, prévenir les abus et prouver l'acceptation d'un devis : c'est notre intérêt légitime.",
        "Nous n'utilisons jamais vos données ou celles de vos clients pour autre chose. Elles ne sont ni vendues, ni cédées, ni utilisées à des fins publicitaires, ni utilisées pour entraîner un quelconque système.",
      ],
    },
    {
      heading: "Combien de temps nous les gardons",
      paragraphs: [
        "Votre compte et vos réglages : pendant toute la durée du contrat.",
        "Les échanges de votre assistant avec vos clients : 2 ans, puis ils sont effacés au fur et à mesure.",
        "Après la fin du service (résiliation arrivée à échéance) : 30 jours pour vous laisser exporter vos données, puis effacement. Après la suppression de votre compte : effacement 30 jours plus tard.",
        "Factures, avoirs, paiements, devis acceptés et leur preuve d'acceptation : 10 ans, comme l'impose la loi.",
        "Questionnaire de devis non terminé : 90 jours. Demande de devis restée sans suite : 3 ans après le dernier contact.",
        "Liens de connexion : 7 jours. Connexions expirées : 30 jours. Identifiant de notification d'un téléphone qui n'est plus utilisé : 30 jours.",
        `Journal de sécurité : ${TODO}.`,
      ],
    },
    {
      heading: "Où sont hébergées vos données",
      paragraphs: [
        "Vos données sont hébergées en France.",
        "Certains prestataires peuvent traiter des données hors de l'Union européenne, aux États-Unis : Stripe (paiement), Twilio (SMS et appels), Meta (WhatsApp et Instagram) et Expo (notifications). Le support technique d'Oracle peut aussi, ponctuellement, intervenir depuis l'extérieur de l'Union européenne.",
        "Ces transferts sont encadrés, selon le prestataire, par la décision d'adéquation de la Commission européenne (« Data Privacy Framework »), par les clauses contractuelles types de la Commission européenne, ou par des règles d'entreprise contraignantes approuvées par les autorités européennes (Oracle).",
      ],
    },
    {
      heading: "Nos prestataires",
      paragraphs: [
        "Chacun est lié à Velekya par un contrat conforme au RGPD et n'accède qu'aux données nécessaires à sa mission.",
        ...subprocessors.map((s) => `${s.heading} : ${s.paragraphs.join(" ")}`),
      ],
    },
    {
      heading: "Sur votre téléphone",
      paragraphs: [
        "Votre connexion est conservée dans l'espace sécurisé du téléphone. Le déverrouillage par empreinte ou par visage est géré par votre téléphone : Velekya ne reçoit jamais ces informations.",
        "Quand vous dictez une réponse, la reconnaissance vocale est assurée par Apple ou Google, qui peuvent traiter le son sur leurs serveurs selon les réglages de votre téléphone. Velekya ne reçoit que le texte, comme si vous l'aviez tapé.",
        "Vous pouvez couper les notifications, ou certaines seulement, dans les réglages de l'application ou de votre téléphone.",
      ],
    },
    {
      heading: "Sécurité",
      paragraphs: [
        "Tous les échanges sont chiffrés. Les coordonnées de vos clients et les accès aux messageries sont chiffrés dans la base de données. La connexion se fait par un lien à usage unique, sans mot de passe à retenir.",
        "Chaque entreprise ne voit que ses propres données. Les membres de l'équipe Velekya n'y accèdent que pour vous aider ou préparer votre assistant.",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "Vous pouvez accéder à vos données, les corriger, les exporter, les effacer, en limiter l'utilisation ou vous opposer à un traitement fondé sur notre intérêt légitime. Vous pouvez aussi donner des directives sur le sort de vos données après votre décès.",
        "Le plus simple : depuis « Mon compte », sur le site ou dans l'application, vous corrigez vos informations, exportez toutes vos données et supprimez votre compte, sans avoir à nous écrire.",
        `Sinon, écrivez à ${legalIdentity.privacyEmail}. Nous répondons dans un délai d'un mois. Si notre réponse ne vous satisfait pas, vous pouvez saisir la CNIL (cnil.fr).`,
        "Si vous êtes client d'une entreprise qui utilise Velekya, adressez-vous d'abord à elle : elle est responsable de vos données. Nous l'aiderons à vous répondre.",
      ],
    },
    {
      heading: "Modifications",
      paragraphs: [
        "Si cette politique change de façon importante, nous vous prévenons par email avant l'entrée en vigueur. La date de dernière mise à jour figure en haut de cette page.",
      ],
    },
  ],
};

export const accordSousTraitance: LegalPage = {
  title: "Accord de sous-traitance des données",
  intro:
    "Cet accord fait partie des conditions générales. Il encadre la façon dont Velekya traite, pour votre compte, les données des personnes qui contactent votre entreprise (article 28 du RGPD).",
  lastUpdated: "2026-12-02",
  sections: [
    {
      heading: "Les rôles",
      paragraphs: [
        "Votre entreprise (« le client ») est responsable du traitement des données de ses propres clients. Velekya est son sous-traitant : elle ne traite ces données que pour faire fonctionner l'assistant du client.",
        "Cet accord s'applique pendant toute la durée du contrat, et jusqu'à l'effacement complet des données.",
      ],
    },
    {
      heading: "Le traitement",
      paragraphs: [
        "Ce que fait Velekya : recevoir les messages, emails, SMS, appels et messages WhatsApp ou Instagram adressés à l'assistant, y répondre, noter les rendez-vous, transmettre au client ce qui doit l'être, tenir le carnet de bord.",
        "Personnes concernées : les clients, patients, prospects et toute personne qui contacte l'entreprise du client par l'intermédiaire de son assistant.",
        "Données concernées : nom, coordonnées (email, numéro de téléphone, compte de messagerie), contenu des messages, rendez-vous, et toute information que ces personnes choisissent d'écrire.",
        "Données sensibles : l'assistant n'en demande pas. Une personne peut toutefois en écrire d'elle-même (par exemple une douleur, chez un dentiste). Le client reste responsable de la base légale de ce traitement et de l'information de ses patients.",
      ],
    },
    {
      heading: "Les engagements de Velekya",
      paragraphs: [
        "Traiter les données uniquement sur les instructions du client : la fiche de poste, les consignes et les réglages choisis dans l'espace client. Si une instruction nous semble contraire au RGPD, nous vous le signalons.",
        "Garantir la confidentialité : seules les personnes de l'équipe Velekya qui en ont besoin accèdent aux données, et elles sont tenues au secret.",
        "Assurer la sécurité : échanges chiffrés, coordonnées chiffrées en base, cloisonnement entre entreprises, sauvegardes, accès réservés et tracés.",
        "Ne jamais utiliser les données pour un autre usage, ni les vendre, ni les céder.",
      ],
    },
    {
      heading: "Les sous-traitants de Velekya",
      paragraphs: [
        "Le client autorise Velekya à faire appel aux prestataires listés ci-dessous. Chacun est soumis à des obligations de protection des données équivalentes à celles de cet accord.",
        ...subprocessors.map((s) => `${s.heading} : ${s.paragraphs.join(" ")}`),
        "Avant d'ajouter ou de remplacer un prestataire, nous prévenons le client par email au moins 30 jours à l'avance. S'il s'y oppose pour un motif légitime et qu'aucune solution n'est trouvée, il peut résilier sans frais.",
      ],
    },
    {
      heading: "Transferts hors de l'Union européenne",
      paragraphs: [
        "Les données sont hébergées en France. Lorsqu'un prestataire les traite aux États-Unis (paiement, SMS et appels, WhatsApp et Instagram, notifications), ou lorsque le support technique de l'hébergeur intervient depuis l'extérieur de l'Union européenne, le transfert est encadré, selon le prestataire, par la décision d'adéquation de la Commission européenne (« Data Privacy Framework »), par ses clauses contractuelles types, ou par des règles d'entreprise contraignantes approuvées par les autorités européennes.",
      ],
    },
    {
      heading: "Aide au client",
      paragraphs: [
        "Droits des personnes : le client peut consulter, exporter et effacer les échanges depuis son espace. Si une personne s'adresse directement à Velekya, nous transmettons sa demande au client sans délai.",
        "Velekya aide le client, sur demande, à réaliser une analyse d'impact ou à répondre à la CNIL, en lui fournissant les informations dont elle dispose.",
      ],
    },
    {
      heading: "Violation de données",
      paragraphs: [
        "En cas de violation de données touchant le client, Velekya le prévient dans les meilleurs délais, et au plus tard 48 heures après en avoir eu connaissance, avec les informations utiles pour qu'il puisse, s'il le faut, la notifier à la CNIL et aux personnes concernées.",
      ],
    },
    {
      heading: "Fin du contrat",
      paragraphs: [
        "À la fin du service, le client dispose de 30 jours pour exporter ses données depuis son espace. Elles sont ensuite effacées, y compris chez nos prestataires, sauf ce que la loi nous oblige à conserver.",
      ],
    },
    {
      heading: "Contrôle",
      paragraphs: [
        "Velekya met à disposition du client, sur demande, les informations nécessaires pour vérifier le respect de cet accord. Un audit peut être réalisé une fois par an, aux frais du client, par un auditeur tenu au secret, avec un préavis de 30 jours.",
      ],
    },
    {
      heading: "Les engagements du client",
      paragraphs: [
        "Le client informe ses propres clients que leurs messages sont traités par son assistant Velekya, par exemple dans sa politique de confidentialité ou sur sa page de contact.",
        "Il ne demande pas à son assistant de collecter des données sans rapport avec son activité.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `Pour toute question sur cet accord : ${legalIdentity.privacyEmail}.`,
      ],
    },
  ],
};

export const suppressionCompte: LegalPage = {
  title: "Supprimer votre compte",
  intro:
    "Vous pouvez supprimer votre compte Velekya et ses données à tout moment, vous-même, depuis le site ou l'application.",
  lastUpdated: "2026-12-02",
  sections: [
    {
      heading: "Depuis l'application",
      paragraphs: [
        "Ouvrez « Mon équipe », puis « Mon compte », touchez « Fermer définitivement le compte » et confirmez.",
      ],
    },
    {
      heading: "Depuis le site",
      paragraphs: [
        "Connectez-vous sur velekya.fr, ouvrez « Mon compte », tapez « SUPPRIMER » dans la zone prévue, puis choisissez « Supprimer définitivement mon compte ».",
        "Seul le titulaire du compte peut le supprimer. Les autres personnes de l'équipe peuvent lui demander de le faire.",
      ],
    },
    {
      heading: "Vous n'avez plus accès à votre compte",
      paragraphs: [
        `Écrivez à ${legalIdentity.privacyEmail} depuis l'adresse email de votre compte. Nous vérifions votre demande et supprimons le compte sous 30 jours au plus.`,
      ],
    },
    {
      heading: "Ce qui se passe ensuite",
      paragraphs: [
        "Votre assistant s'arrête tout de suite, votre contrat prend fin et vous êtes déconnecté de tous vos appareils. Aucune nouvelle facture n'est émise et la carte enregistrée est retirée.",
        "La suppression est définitive : vous ne pouvez plus vous connecter. Votre compte, votre assistant, ses échanges, vos consignes et vos réglages sont conservés 30 jours sans que personne ne s'en serve, puis effacés.",
        "Seuls restent, le temps imposé par la loi (10 ans), les factures, les avoirs, les paiements et les devis acceptés avec leur preuve d'acceptation.",
      ],
    },
    {
      heading: "Avant de supprimer",
      paragraphs: [
        "Exportez d'abord vos données depuis « Mon compte » : après la suppression, vous n'y aurez plus accès. Si vous voulez seulement arrêter de payer, la résiliation suffit : votre assistant travaille jusqu'à la fin de la période payée.",
      ],
    },
  ],
};

export const cookiesCopy = {
  title: "Cookies",
  intro:
    "Nous n'utilisons que des cookies strictement nécessaires au fonctionnement du site (votre session, votre choix d'affichage). Ils ne servent pas à vous suivre.",
  banner: {
    text: "Ce site utilise uniquement des cookies nécessaires à son bon fonctionnement. Si nous ajoutons un jour des mesures d'audience, vous pourrez les refuser ici, aussi simplement que les accepter.",
    accept: "Tout accepter",
    reject: "Tout refuser",
    manage: "En savoir plus",
  },
  sections: [
    {
      heading: "Cookies nécessaires",
      paragraphs: [
        "Ils permettent de vous garder connecté et de mémoriser vos préférences d'affichage. Sans eux, le site ne peut pas fonctionner. Ils ne nécessitent pas votre consentement.",
      ],
    },
    {
      heading: "Mesure d'audience",
      paragraphs: [
        "Nous n'en utilisons pas aujourd'hui. Si cela change, un bandeau vous permettra de refuser d'un seul clic, et ce choix sera respecté sur toutes vos visites.",
      ],
    },
  ],
} as const;
