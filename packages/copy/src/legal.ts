/**
 * Pages légales — mentions légales, conditions générales, politique de
 * confidentialité, cookies.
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
  rcs: TODO,
  vatNumber: TODO, // TVA intracommunautaire
  headOffice: TODO, // adresse du siège
  publicationDirector: TODO, // directeur de la publication
  contactEmail: "bonjour@velekya.fr",
  host: {
    name: TODO,
    address: TODO,
  },
  dpoEmail: "confidentialite@velekya.fr",
} as const;

export const mentionsLegales: LegalPage = {
  title: "Mentions légales",
  intro:
    "Informations sur l'éditeur du site et l'hébergeur, conformément à la loi pour la confiance dans l'économie numérique.",
  lastUpdated: "2026-09-08",
  sections: [
    {
      heading: "Éditeur du site",
      paragraphs: [
        `Le site velekya.fr est édité par ${legalIdentity.publisher}, ${legalIdentity.legalForm} au capital de ${legalIdentity.capital}, dont le siège social est situé ${legalIdentity.headOffice}.`,
        `Immatriculée au registre du commerce et des sociétés sous le numéro ${legalIdentity.siren} (${legalIdentity.rcs}). Numéro de TVA intracommunautaire : ${legalIdentity.vatNumber}.`,
        `Directeur de la publication : ${legalIdentity.publicationDirector}. Contact : ${legalIdentity.contactEmail}.`,
      ],
    },
    {
      heading: "Hébergement",
      paragraphs: [
        `Le site et les données sont hébergés dans l'Union européenne par ${legalIdentity.host.name}, ${legalIdentity.host.address}.`,
        "Les données personnelles ne sont jamais transférées en dehors de l'Union européenne.",
      ],
    },
    {
      heading: "Propriété intellectuelle",
      paragraphs: [
        "L'ensemble des contenus de ce site (textes, visuels, mise en forme) est protégé. Toute reproduction sans autorisation est interdite.",
      ],
    },
    {
      heading: "Nous joindre",
      paragraphs: [
        `Pour toute question sur le site ou son contenu, écrivez à ${legalIdentity.contactEmail}. Un bouton « Parler à un humain » est également disponible sur chaque page.`,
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
  lastUpdated: "2026-12-01",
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
        "Pour les données de vos clients, Velekya agit comme sous-traitant au sens du RGPD, pour votre compte et selon vos instructions. Le détail figure dans notre politique de confidentialité.",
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
    "Comment nous traitons vos données et celles de vos clients, et comment exercer vos droits.",
  lastUpdated: "2026-12-01",
  sections: [
    {
      heading: "Responsable du traitement",
      paragraphs: [
        `${legalIdentity.publisher} est responsable du traitement des données collectées via velekya.fr et l'application. Délégué à la protection des données : ${legalIdentity.dpoEmail}.`,
      ],
    },
    {
      heading: "Données que nous traitons",
      paragraphs: [
        "Pour votre compte : votre nom, votre adresse email, votre numéro de téléphone, les informations sur votre établissement et votre moyen de paiement.",
        "Pour le fonctionnement de votre assistant : les échanges avec vos clients (messages, demandes, rendez-vous) et les consignes que vous ajoutez.",
        "Techniques : journaux de connexion, strictement nécessaires à la sécurité, sans contenu personnel en clair.",
      ],
    },
    {
      heading: "Pourquoi nous les traitons",
      paragraphs: [
        "Pour créer et faire fonctionner votre assistant, vous facturer, assurer la sécurité du service et répondre à vos demandes de support.",
        "Nous n'utilisons jamais vos données ou celles de vos clients pour autre chose. Elles ne sont ni vendues, ni cédées, ni utilisées à des fins publicitaires.",
      ],
    },
    {
      heading: "Où sont hébergées vos données",
      paragraphs: [
        "En France, chez un hébergeur français. Aucune donnée personnelle n'est transférée en dehors de l'Union européenne.",
        "Les données personnelles sensibles sont chiffrées au repos, et tous les échanges sont chiffrés en transit.",
      ],
    },
    {
      heading: "Combien de temps nous les gardons",
      paragraphs: [
        "Tant que votre contrat est actif. Après la fin du service (à l'issue de la période déjà payée qui suit une résiliation) : 30 jours pour l'export, puis effacement. Les documents comptables sont conservés le temps imposé par la loi.",
      ],
    },
    {
      heading: "Vos droits",
      paragraphs: [
        "Vous pouvez consulter, corriger, exporter ou supprimer vos données directement depuis votre espace, dans « Mon compte » — pas besoin de nous écrire.",
        `Pour toute question, contactez ${legalIdentity.dpoEmail}. Vous pouvez aussi saisir la CNIL.`,
      ],
    },
    {
      heading: "Sous-traitants",
      paragraphs: [
        "Nous faisons appel à des prestataires pour l'hébergement, l'envoi des emails et le paiement. Chacun est encadré par un contrat conforme au RGPD et n'accède qu'aux données strictement nécessaires.",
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
