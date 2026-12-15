const emails = {
  welcome: { subject: "Bienvenue chez SENDYL Hair", body: (name: string) => `Bonjour ${name}, votre compte a bien été créé.` },
  reset: { subject: "Réinitialisation de votre mot de passe", body: (link: string) => `Lien de réinitialisation : ${link}` },
  paid: { subject: (n: string) => `Paiement confirmé — ${n}`, body: (amount: string, ref: string) => `Paiement de ${amount} reçu (réf. ${ref}).` },
  confirmed: { subject: (n: string) => `Confirmation de commande ${n}`, body: (count: number) => `Merci pour votre commande de ${count} article${count > 1 ? "s" : ""}.` },
  preparing: { subject: (n: string) => `Commande ${n} en préparation`, body: "Votre commande est en cours de préparation dans notre atelier." },
  shipped: { subject: (n: string) => `Commande ${n} expédiée`, body: (carrier: string, tracking: string) => `Votre colis est en route avec ${carrier}. Suivi : ${tracking}.` },
  delivered: { subject: (n: string) => `Commande ${n} livrée`, body: "Votre colis a été livré. Nous espérons que votre perruque vous plaît !" },
  refunded: { subject: (n: string) => `Remboursement de la commande ${n}`, body: (amount: string) => `Un remboursement de ${amount} a été émis via Stripe.` },
  newsletter: { subject: "Bienvenue dans le cercle SENDYL", body: "Votre code de bienvenue : BIENVENUE10" },
  tracking: { pickedUp: "Colis pris en charge", delivered: "Colis livré" },
  errors: {
    exists: "Un compte existe déjà avec cette adresse e-mail.",
    credentials: "E-mail ou mot de passe incorrect.",
    expired: "Ce lien n’est plus valide.",
  },
};

export default emails;
