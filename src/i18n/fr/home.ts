const home = {
  hero: {
    eyebrow: "Perruques en fibre premium",
    title: "L’allure, ",
    titleEm: "sans compromis",
    text: "Des textures naturelles, un tombé maîtrisé et une pose facile. Trouvez la perruque qui vous ressemble.",
    wigs: "Découvrir les perruques",
    new: "Nouveautés",
  },
  newArrivals: { eyebrow: "Tout juste arrivées", title: "Nouveautés" },
  bestSellers: { eyebrow: "Les plus aimées", title: "Meilleures ventes" },
  signature: {
    eyebrow: "Nos incontournables",
    titleEm: "la signature",
    discover: (name: string) => `Découvrir ${name}`,
  },
  collections: { eyebrow: "Collections", title: "Choisissez votre texture", cta: "Toutes les perruques" },
  universe: {
    eyebrow: "L’univers SENDYL",
    title: "Une chevelure qui vous ressemble, ",
    titleEm: "chaque jour",
    text: "SENDYL Hair sélectionne des fibres premium au rendu naturel, pensées pour la douceur, le mouvement et la facilité de pose. Chaque modèle est choisi pour sublimer votre allure, sans contrainte.",
    cta: "Notre histoire",
  },
  care: { eyebrow: "Soins & accessoires", title: "Le rituel SENDYL", cta: "Tous les soins", bundle: "Rituel complet" },
  reviews: {
    eyebrow: "Elles en parlent",
    title: "Avis clientes",
    empty: "Les premiers avis vérifiés apparaîtront ici.",
    sampleTitle: "Avis exemple",
    sampleBody: "Emplacement réservé à un avis client vérifié, publié depuis l’administration.",
  },
  reassurance: {
    label: "Nos engagements",
    items: [
      { title: "Fibre premium", text: "Douce, naturelle et résistante à la chaleur." },
      { title: "Expédition soignée", text: "Colis suivi, emballage protecteur." },
      { title: "Retours 14 jours", text: "Perruque non portée, dans son emballage." },
      { title: "Paiement sécurisé", text: "Stripe, CB, Apple Pay et Google Pay." },
    ],
  },
  newsletter: {
    eyebrow: "Le cercle SENDYL",
    title: "−10 % sur votre première commande",
    text: "Inscrivez-vous pour recevoir nos nouveautés en avant-première et des conseils d’entretien.",
  },
  brand: {
    wordmark: "SENDYL Hair",
    mark: "Illustration SENDYL Hair : visage féminin aux cheveux au vent",
    tagline: "100% Premium Fiber Hair",
  },
  contact: {
    meta: { title: "Contact", description: "Une question sur une perruque, une commande ou l’entretien ? Écrivez à SENDYL Hair." },
    eyebrow: "Contact",
    title: "Nous écrire",
    intro: "Une question sur un modèle, une commande ou l’entretien ? Nous répondons sous 24 h ouvrées.",
    other: "Autres moyens",
    email: "E-mail : ",
    emailTodo: "[adresse à fournir]",
    social: "Instagram et TikTok : ",
    socialTodo: "[comptes à fournir]",
  },
  layout: {
    breadcrumbs: { label: "Fil d’Ariane", home: "Accueil" },
    search: {
      title: "Rechercher un produit",
      label: "Rechercher",
      placeholder: "Body wave, 26 pouces, miel…",
      count: (n: number) => `${n} résultat${n > 1 ? "s" : ""}`,
      none: (q: string) => `Aucun résultat pour « ${q} ».`,
    },
    contactForm: {
      name: "Prénom et nom",
      email: "Adresse e-mail",
      order: "N° de commande",
      optional: "Facultatif",
      message: "Message",
      submit: "Envoyer",
      sent: "Merci, votre message a bien été envoyé. Nous revenons vers vous très vite.",
    },
  },
};

export default home;
