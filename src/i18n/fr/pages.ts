// Section de contenu : paragraphes puis liste ; les « [à compléter] » sont surlignés à l’affichage
type Section = { title: string; body?: string[]; list?: string[] };

const about: Section[] = [
  {
    title: "Notre vision",
    body: ["[Texte à fournir] Présentez ici l’origine de SENDYL Hair, la fondatrice et ce qui a motivé la création de la marque."],
  },
  {
    title: "Nos engagements",
    list: [
      "Des fibres premium sélectionnées pour leur douceur, leur tenue et leur rendu naturel.",
      "Des modèles faciles à poser, pensés pour le quotidien comme pour les grandes occasions.",
      "Un accompagnement personnalisé avant et après l’achat.",
    ],
  },
  {
    title: "Le choix de l’indépendance",
    body: ["SENDYL Hair vend en direct sur sa propre boutique : vos données ne sont jamais revendues, et chaque commande est préparée avec soin."],
  },
];

const legal: Section[] = [
  {
    title: "Éditeur du site",
    body: ["Le site SENDYL Hair est édité par :"],
    list: [
      "Dénomination sociale : [à compléter]",
      "Forme juridique : société à responsabilité limitée (SARL)",
      "Capital social : [à compléter] €",
      "Siège social : [à compléter]",
      "RCS : [à compléter]",
      "SIRET : [à compléter]",
      "N° de TVA intracommunautaire : [à compléter]",
      "Directeur de la publication : [à compléter]",
      "Contact : [à compléter]",
    ],
  },
  {
    title: "Hébergement",
    body: ["Le site est hébergé sur un serveur privé virtuel (VPS) situé dans l’Union européenne."],
    list: ["Hébergeur : [à compléter]", "Adresse : [à compléter]", "Contact : [à compléter]"],
  },
  {
    title: "Propriété intellectuelle",
    body: ["La marque SENDYL Hair®, son logo et l’ensemble des contenus du site sont protégés. Toute reproduction sans autorisation est interdite."],
  },
  {
    title: "Données personnelles",
    body: ["Le traitement de vos données personnelles est décrit dans notre politique de confidentialité & cookies."],
  },
];

const privacy: Section[] = [
  {
    title: "Responsable du traitement",
    body: [
      "SENDYL Hair, SARL dont le siège est situé [à compléter], est responsable des traitements de données décrits ci-dessous.",
      "Contact pour toute question relative à vos données : [à compléter]",
    ],
  },
  {
    title: "Données collectées et finalités",
    body: ["Nous collectons uniquement les données nécessaires :"],
    list: [
      "Commande et livraison : identité, coordonnées, adresses de livraison et de facturation, contenu de la commande (exécution du contrat).",
      "Compte client : adresse e-mail, identifiants de connexion, historique de commandes, préférences d’accessibilité (exécution du contrat).",
      "Newsletter : adresse e-mail, uniquement avec votre consentement, retirable à tout moment via le lien de désinscription.",
      "Service client : messages envoyés via le formulaire de contact (intérêt légitime).",
      "Mesure d’audience : statistiques de fréquentation anonymes (intérêt légitime).",
      "Facturation : pièces comptables (obligation légale).",
    ],
  },
  {
    title: "Hébergement des données",
    body: ["Le site et vos données sont hébergés dans l’Union européenne."],
  },
  {
    title: "Destinataires",
    body: [
      "Vos données ne sont jamais vendues ni louées. Elles sont transmises uniquement aux prestataires nécessaires au service, dans la limite de ce dont ils ont besoin. Certains peuvent traiter des données hors de l’Union européenne : ces transferts sont encadrés par une décision d’adéquation ou par les clauses contractuelles types de la Commission européenne.",
    ],
    list: [
      "Stripe : traitement des paiements (carte bancaire, Apple Pay, Google Pay). SENDYL Hair ne stocke aucune donnée de carte bancaire.",
      "Resend : envoi des e-mails transactionnels (confirmation et suivi de commande, réinitialisation du mot de passe).",
      "Boxtal, notre partenaire logistique, et les transporteurs (Mondial Relay, Colissimo, Chronopost, DHL Express) : nom, adresse, téléphone et e-mail nécessaires à l’expédition et au suivi du colis.",
    ],
  },
  {
    title: "Durées de conservation",
    list: [
      "Commandes et factures : 10 ans (obligation comptable).",
      "Compte client : [à compléter]",
      "Newsletter : jusqu’à votre désinscription.",
      "Messages au service client : [à compléter]",
    ],
  },
  {
    title: "Cookies et stockage local",
    body: [
      "Ce site ne dépose aucun cookie publicitaire ni traceur tiers. La mesure d’audience est assurée par Umami, auto-hébergé dans l’Union européenne, sans cookie et sans donnée permettant de vous identifier : elle ne requiert donc pas votre consentement.",
      "Seul le stockage strictement nécessaire au fonctionnement du site est utilisé sur votre appareil : panier, session de connexion et préférences d’accessibilité. Il est exempté de consentement.",
    ],
  },
  {
    title: "Vos droits",
    body: [
      "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données, du droit de retirer votre consentement à tout moment et de définir des directives relatives à leur sort après votre décès.",
      "Pour exercer ces droits, écrivez-nous à [à compléter]. Nous vous répondons dans un délai d’un mois.",
      "Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).",
    ],
  },
];

const terms: Section[] = [
  {
    title: "Objet",
    body: [
      "Les présentes conditions générales de vente régissent les ventes de perruques et de produits de soin conclues sur le site SENDYL Hair entre la société [à compléter], SARL au capital de [à compléter] €, immatriculée au RCS de [à compléter] sous le numéro [à compléter], dont le siège est situé [à compléter] (« le Vendeur »), et toute personne physique agissant en qualité de consommateur (« le Client »).",
      "Toute commande implique l’acceptation des présentes conditions, dans leur version en vigueur au jour de la commande. Version en vigueur au [à compléter].",
    ],
  },
  {
    title: "Prix",
    body: [
      "Les prix sont indiqués en euros toutes taxes comprises (TTC), TVA française de 20 % incluse, hors frais de livraison. Les frais de livraison sont indiqués avant la validation de la commande.",
      "Les ventes livrées en outre-mer et hors de l’Union européenne sont facturées hors taxes, en exonération de TVA (article 262 I du Code général des impôts) : la TVA est déduite du montant de la commande, frais de livraison compris. Les droits de douane, taxes d’importation et frais de dédouanement éventuels sont à la charge du destinataire.",
      "Les produits sont facturés au prix en vigueur lors de la validation de la commande.",
    ],
  },
  {
    title: "Commande",
    body: [
      "Le Client sélectionne les produits et leurs variantes (teinte, longueur), vérifie le contenu de son panier, choisit son mode de livraison, puis confirme sa commande et procède au paiement. La vente est conclue à la confirmation du paiement ; un e-mail récapitulatif est alors adressé au Client.",
      "Les offres sont valables dans la limite des stocks disponibles. En cas d’indisponibilité après commande, le Client en est informé et remboursé sans délai.",
    ],
  },
  {
    title: "Paiement",
    body: [
      "Le paiement est exigible à la commande. Il s’effectue de manière sécurisée via Stripe, par carte bancaire, Apple Pay ou Google Pay. Les données de paiement sont traitées directement par Stripe et ne sont jamais stockées par SENDYL Hair.",
    ],
  },
  {
    title: "Livraison",
    body: [
      "Les commandes sont expédiées via notre partenaire logistique, avec un numéro de suivi, à l’adresse indiquée par le Client. Les délais et tarifs applicables sont précisés sur la page Livraison & retours et lors de la commande. Les risques sont transférés au Client à la réception des produits.",
      "En cas de dépassement du délai de livraison, le Client peut résoudre le contrat dans les conditions prévues aux articles L216-6 et suivants du Code de la consommation.",
      "Zones et transporteurs :",
    ],
    list: [
      "France et Monaco : Mondial Relay (point relais), Colissimo (domicile), Chronopost (express). Livraison offerte dès 120 € d’achat, hors express.",
      "Union européenne : Mondial Relay, Colissimo International, DHL Express.",
      "Outre-mer : Colissimo Outre-mer.",
      "International : Colissimo International, DHL Express.",
    ],
  },
  {
    title: "Droit de rétractation",
    body: [
      "Conformément à l’article L221-18 du Code de la consommation, le Client dispose d’un délai de 14 jours à compter de la réception des produits pour exercer son droit de rétractation, sans avoir à motiver sa décision.",
      "Pour des raisons d’hygiène et de protection de la santé (article L221-28, 5° du Code de la consommation), le droit de rétractation ne s’applique qu’aux perruques non portées, retournées dans leur emballage d’origine avec leur film de protection intact, et aux produits de soin non ouverts.",
      "Le Client notifie sa décision par écrit à [à compléter], puis renvoie les produits au plus tard 14 jours après cette notification. Frais de retour : [à compléter]",
      "Le Vendeur rembourse la totalité des sommes versées, frais de livraison initiaux compris (sur la base du mode de livraison standard le moins coûteux), au plus tard 14 jours après avoir été informé de la décision du Client, sur le moyen de paiement utilisé lors de la commande. Le remboursement peut être différé jusqu’à la réception des produits retournés.",
    ],
  },
  {
    title: "Garanties légales",
    body: [
      "Le Vendeur est tenu de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).",
      "Au titre de la garantie de conformité, le Client dispose de deux ans à compter de la délivrance du produit pour agir. Il peut choisir entre la réparation et le remplacement, ou à défaut obtenir une réduction du prix ou la résolution de la vente. Durant ce délai, il n’a pas à prouver que le défaut existait lors de la délivrance.",
      "Au titre de la garantie des vices cachés, le Client peut, dans les deux ans suivant la découverte du vice, choisir entre la résolution de la vente et une réduction du prix (article 1644 du Code civil).",
    ],
  },
  {
    title: "Service client",
    body: ["Pour toute question ou réclamation : [à compléter]"],
  },
  {
    title: "Médiation de la consommation",
    body: [
      "Conformément à l’article L612-1 du Code de la consommation, après une réclamation écrite restée sans réponse satisfaisante auprès du Vendeur, le Client peut recourir gratuitement au médiateur de la consommation suivant : [à compléter]",
    ],
  },
  {
    title: "Données personnelles",
    body: ["Les données du Client sont traitées conformément à notre politique de confidentialité & cookies."],
  },
  {
    title: "Droit applicable",
    body: [
      "Les présentes conditions sont soumises au droit français, sans priver le Client de la protection que lui assurent les dispositions impératives de la loi de son pays de résidence. À défaut de résolution amiable, le litige est porté devant la juridiction compétente.",
    ],
  },
];

const pages = {
  about: {
    title: "La maison SENDYL",
    eyebrow: "Notre histoire",
    intro: "Une marque pensée pour sublimer chaque allure, avec exigence et simplicité.",
    description: "L’histoire et les engagements de SENDYL Hair, marque de perruques en fibre premium.",
    metaTitle: "La maison",
    sections: about,
    cta: "Découvrir la collection",
  },
  faq: {
    title: "Questions fréquentes",
    eyebrow: "Aide",
    description: "Pose, entretien, tailles, livraison, TVA et retours : toutes les réponses sur les perruques SENDYL Hair.",
    items: [
      {
        q: "Qu’est-ce qu’une fibre premium ?",
        a: "Une fibre synthétique haut de gamme, douce et résistante à la chaleur (jusqu’à 150 °C), au rendu proche du cheveu naturel.",
      },
      {
        q: "Quelle est la différence entre lace front, full lace et glueless ?",
        a: "La lace front couvre l’avant du crâne pour une ligne naturelle, la full lace couvre toute la tête pour toutes les coiffures, et la glueless se pose sans colle grâce à ses peignes et sa bande élastique.",
      },
      {
        q: "Comment choisir ma taille ?",
        a: "Nos bonnets moyens (55 cm) conviennent à la majorité des tours de tête et sont ajustables. Mesurez votre tour de tête au niveau de la ligne frontale et de la nuque.",
      },
      {
        q: "Comment entretenir ma perruque ?",
        a: "Démêlez avec une brosse à picots larges, lavez toutes les 10 à 15 utilisations avec un shampoing doux et séchez à l’air libre sur un support.",
      },
      {
        q: "Quels sont les délais de livraison ?",
        a: "Les commandes sont expédiées sous 24 h ouvrées. En France : point relais 3 à 5 jours, domicile 2 à 3 jours, express 24 h. Dans l’Union européenne, comptez 1 à 8 jours selon le mode choisi, et 2 à 15 jours pour l’outre-mer et l’international.",
      },
      {
        q: "Livrez-vous hors de France ?",
        a: "Oui : dans toute l’Union européenne, en outre-mer et dans de nombreux pays (Royaume-Uni, Suisse, États-Unis, Canada, Afrique, Moyen-Orient). La livraison est offerte en France dès 120 € d’achat, hors express.",
      },
      {
        q: "Les prix incluent-ils la TVA ?",
        a: "Oui, nos prix sont affichés TTC, TVA française de 20 % incluse. Pour l’outre-mer et hors de l’Union européenne, la commande est facturée hors TVA (export) ; des droits et taxes d’importation peuvent être demandés à la livraison.",
      },
      {
        q: "Quels moyens de paiement acceptez-vous ?",
        a: "Carte bancaire, Apple Pay et Google Pay, via la plateforme sécurisée Stripe. Nous ne conservons aucune donnée de carte bancaire.",
      },
      {
        q: "Puis-je retourner une perruque ?",
        a: "Oui, sous 14 jours après réception, si elle n’a pas été portée et qu’elle est renvoyée dans son emballage d’origine avec son film de protection intact. Les soins doivent être non ouverts.",
      },
    ],
  },
  shipping: {
    title: "Livraison & retours",
    eyebrow: "Aide",
    description: "Zones, transporteurs, délais et frais de livraison, TVA à l’export, retours et remboursements SENDYL Hair.",
    delivery: "Livraison",
    deliveryText: "Les commandes sont préparées et expédiées sous 24 h ouvrées via notre partenaire logistique, avec numéro de suivi.",
    table: { caption: "Modes de livraison par zone", zone: "Zone", method: "Mode", carrier: "Transporteur", delay: "Délai", rate: "Tarif" },
    zones: { fr: "France & Monaco", eu: "Union européenne", "outre-mer": "Outre-mer", monde: "International" },
    kinds: { relay: "Point relais", home: "Domicile", express: "Express" },
    days: (min: number, max: number) => (min === max ? `${min} jour ouvré` : `${min} à ${max} jours ouvrés`),
    freeFrom: (amount: string) => `Offerte dès ${amount}, hors express`,
    indicative: "Tarifs indicatifs, susceptibles d’évoluer : le montant exact est calculé lors de la commande selon l’adresse de livraison.",
    countries: "Pays desservis",
    served: (zone: string, list: string) => `${zone} : ${list}.`,
    taxes: "Prix, TVA et droits de douane",
    taxesText: [
      "Nos prix sont affichés TTC, TVA française de 20 % incluse : ils s’appliquent tels quels en France et dans l’Union européenne.",
      "Les commandes livrées en outre-mer et hors de l’Union européenne sont facturées hors TVA (export, article 262 I du CGI) : la TVA est déduite lors de la commande, frais de livraison compris. Des droits de douane et taxes d’importation peuvent être exigés du destinataire à la livraison et restent à sa charge.",
    ],
    returns: "Retours",
    returnsText: [
      "Vous disposez de 14 jours après réception pour nous retourner un article. Pour des raisons d’hygiène, les perruques doivent être non portées, dans leur emballage d’origine avec leur film de protection intact ; les soins doivent être non ouverts.",
      "Pour initier un retour, écrivez-nous depuis la page Contact en indiquant votre numéro de commande. Frais de retour : [à compléter]",
    ],
    refund: "Remboursement",
    refundText: "Le remboursement est effectué sur le moyen de paiement d’origine au plus tard 14 jours après votre demande, et peut être différé jusqu’à réception et contrôle de l’article retourné.",
  },
  legal: {
    title: "Mentions légales",
    description: "Éditeur, hébergement et propriété intellectuelle du site SENDYL Hair.",
    sections: legal,
  },
  terms: {
    title: "Conditions générales de vente",
    intro: "Document à faire valider par un professionnel du droit avant la mise en ligne.",
    description: "Prix, commande, paiement, livraison, rétractation et garanties : les conditions de vente SENDYL Hair.",
    sections: terms,
  },
  privacy: {
    title: "Confidentialité & cookies",
    description: "Données collectées, prestataires, hébergement dans l’Union européenne, cookies et vos droits RGPD.",
    sections: privacy,
  },
  sitemap: {
    title: "Plan du site",
    description: "Toutes les pages, collections et produits de la boutique SENDYL Hair.",
    collections: "Collections",
    products: "Produits",
  },
};

export default pages;
