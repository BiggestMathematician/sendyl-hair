# SENDYL Hair

Boutique en ligne de la marque SENDYL Hair : perruques en fibre premium et soins capillaires.

## Phase actuelle : démo statique

Site Next.js exporté en statique avec un back-end simulé (localStorage) : catalogue, filtres, panier, codes promo, offres groupées, commande avec paiement Stripe simulé, comptes clientes, suivi de commande, e-mails transactionnels simulés et administration.

- Démo : GitHub Pages (déployée par `.github/workflows/pages.yml`)
- Storybook : `/storybook/` sur la même URL

## Commandes

```bash
pnpm dev               # serveur de développement
pnpm build             # export statique dans out/
pnpm storybook         # bibliothèque de composants
pnpm lint
node scripts/bake-textures.mts   # précompile les textures soie Three.js
```

Node 22 recommandé.

## Architecture cible (production, VPS)

Next.js · Payload CMS (admin, collections) · PostgreSQL · Stripe (Checkout, webhooks, remboursements) · Resend (e-mails) · prestataire d'expédition (Boxtal ou Sendcloud).
Les types de `src/lib/types.ts` préfigurent les collections Payload ; `src/stores/db.ts` est le back-end simulé à remplacer.
