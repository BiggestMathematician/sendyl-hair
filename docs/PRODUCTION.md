# Mise en production de SENDYL Hair

Guide de lancement : ce que tu achètes, ce que tu me transmets, et ce que j'automatise. Prix relevés le 15/12/2026 sur les pages officielles.

## 1. Architecture cible

```
Cliente ──HTTPS──► Cloudflare (DNS, CDN, pare-feu, anti-DDoS)
                     │  TLS « Full (strict) », seules les IP Cloudflare atteignent le serveur
                     ▼
               VPS OVHcloud (Ubuntu 24.04 LTS, France)
               ├── Caddy        : HTTPS, en-têtes de sécurité (CSP, HSTS…), limitation de débit
               ├── Next.js 16   : boutique FR/EN
               ├── Payload CMS  : admin /admin (produits, variantes, stock, commandes, avis, promos, stats)
               ├── PostgreSQL 17 : base de données, jamais exposée sur Internet
               └── Umami        : statistiques sans cookies
Services externes : Stripe (paiement), Resend (e-mails), Boxtal (étiquettes et suivi)
Sauvegardes : chaque nuit, chiffrées, vers une Storage Box hors du VPS + export SQL écrasé à chaque passage
```

## 2. Budget (TTC)

| Poste | Choix recommandé | Par mois | 1re année | Années suivantes |
|---|---|---|---|---|
| Domaines | OVHcloud `.fr` + `.com` | – | 16,18 € | 26,50 € |
| Serveur | OVHcloud **VPS-2** (4 vCores, 8 Go, 75 Go NVMe, sauvegarde hebdo incluse) | 8,65 € | 103,80 € | 103,80 € |
| Boîte mail pro | OVHcloud E-mail Starter (contact@), 15 Go | 0,36 € | 4,32 € | 4,32 € |
| E-mails automatiques | Resend gratuit (3 000/mois, 100/jour) | 0 € | 0 € | 0 € |
| Sauvegardes externes | Hetzner Storage Box BX11 (1 To) | 3,84 € | 46,08 € | 46,08 € |
| DNS, CDN, pare-feu | Cloudflare Free | 0 € | 0 € | 0 € |
| Surveillance | UptimeRobot Free (usage commercial autorisé) | 0 € | 0 € | 0 € |
| **Total** | | **≈ 12,85 €** | **≈ 170 €** | **≈ 181 €** |

Ces dépenses sont des charges de la SARL, et la TVA est récupérable.

**Coûts à l'usage, sans abonnement :**
- **Stripe** : 1,5 % + 0,25 € par carte européenne standard, 2,8 % + 0,25 € par carte premium, 2,5 % + 0,25 € par carte britannique, 3,15 % + 0,25 € par carte internationale.
- **Klarna** (si activé plus tard) : 4,99 % + 0,40 € en France.
- **Boxtal** : uniquement le prix de chaque étiquette, sans abonnement ; assurance à partir de 0,85 €.

**Variante économique, ≈ 75 € la 1re année :** VPS-1 (4 Go, 40 Go) et sauvegardes sur l'offre gratuite Backblaze B2 ou Cloudflare R2 (10 Go). Le disque devient juste pour les photos.

**Points à surveiller :**
- Hetzner a rendu ses VPS bon marché indisponibles en 2026, d'où le choix d'OVHcloud.
- Cloudflare et Porkbun ne vendent pas de `.fr`.
- Resend gratuit plafonne à 100 e-mails par jour. Au-delà, l'offre Pro coûte 20 $/mois.

## 3. Ce que tu fais, dans l'ordre

Active la double authentification (2FA) sur **chaque** compte créé ci-dessous.

1. **OVHcloud** (un seul compte, au nom de la SARL) :
   - les deux noms de domaine (`.fr` + `.com`) ;
   - le **VPS-2**, sous **Ubuntu 24.04**, en datacenter France (Gravelines ou Strasbourg) ;
   - une adresse **E-mail Starter** (`contact@`).
2. **Cloudflare** : crée un compte gratuit, ajoute le domaine, puis remplace chez OVH les serveurs DNS par ceux que Cloudflare indique.
3. **Stripe** :
   - active le compte avec les infos de la SARL (Kbis, IBAN, pièce d'identité du gérant) ;
   - active Apple Pay et Google Pay.
4. **Resend** : crée un compte. Je déclare le domaine pour l'envoi.
5. **Boxtal** :
   - ouvre un compte professionnel (SARL) ;
   - active le **prélèvement différé**, obligatoire pour créer des étiquettes par API ;
   - génère les clés **API v3**.
6. **Hetzner** : commande une Storage Box BX11.
7. **UptimeRobot** : crée un compte gratuit. Les alertes arrivent sur ton e-mail.
8. **Informations légales**, pour les mentions légales et les CGV : raison sociale, capital, RCS, SIRET, n° TVA intracommunautaire, siège, directeur de la publication, médiateur de la consommation.

## 4. Les accès à me transmettre, en sécurité

**Règle absolue : aucun mot de passe ni aucune clé ne s'écrit dans la conversation.**

| Accès | Comment |
|---|---|
| Serveur | Je génère sur ce Mac une clé SSH dédiée et je te donne sa partie **publique**. Tu la colles dans OVH à l'installation du VPS, puis tu m'envoies l'**IP** du serveur. |
| Clés secrètes (Stripe, Resend, Boxtal, Cloudflare, Storage Box) | Tu les enregistres toi-même dans GitHub avec `gh secret set NOM_DU_SECRET` : la saisie est masquée et je ne les vois jamais. Le déploiement les installe sur le serveur dans un fichier lisible uniquement par l'application. |
| Stripe | Une **clé restreinte** (`rk_live_…`), limitée au paiement et au remboursement, plutôt que la clé secrète complète. |
| Cloudflare | Un **jeton d'API** limité à ta zone (DNS + paramètres), pas la clé globale. |
| Domaine et comptes | Tous les comptes restent à ton nom. Je n'ai besoin d'aucun identifiant de connexion. |

Ensuite, tape `/ship` : je m'occupe du reste.

## 5. Ce que j'automatise

- **Installation du serveur** :
  - utilisateur dédié, connexion SSH par clé uniquement, root interdit ;
  - pare-feu n'acceptant que Cloudflare sur 80/443 ;
  - CrowdSec ou fail2ban ;
  - mises à jour de sécurité Ubuntu automatiques ;
  - Docker sans aucun port de base de données exposé.
- **Déploiement continu** à chaque modification validée sur `main` :
  - lint, build, Lighthouse, CodeQL et audit des dépendances ;
  - image Docker signée, publiée sur GitHub ;
  - mise en ligne sans coupure, puis contrôle de santé ;
  - **retour automatique** à la version précédente en cas d'échec.
- **Sécurité applicative** :
  - en-têtes CSP, HSTS, `X-Frame-Options` et `Referrer-Policy` ;
  - webhooks Stripe vérifiés par signature ;
  - limitation des tentatives de connexion ;
  - admin `/admin` protégée en plus par **Cloudflare Access** (code envoyé par e-mail) ;
  - mots de passe hachés (Payload) ;
  - aucune donnée de carte bancaire stockée chez nous.
- **Sauvegardes** :
  - chaque nuit, `pg_dump` de PostgreSQL et des photos, **chiffrés**, envoyés sur la Storage Box. Conservation : 7 jours, 4 semaines, 6 mois.
  - un **export SQL `pgsql-latest`**, écrasé à chaque passage, chiffré avec une clé qui ne quitte jamais ta possession, et récupérable depuis GitHub Actions (workflow `backup.yml`).
  - un **test de restauration automatique** chaque mois.
- **Maintenance** :
  - Dependabot propose chaque semaine les mises à jour, qui sont testées par la CI avant fusion ;
  - UptimeRobot te prévient si le site tombe ;
  - certificats HTTPS renouvelés automatiquement.
- **E-mails** :
  - domaine authentifié (SPF, DKIM, DMARC) pour éviter les spams ;
  - confirmation de commande, paiement, expédition, suivi, création de compte et mot de passe oublié, en français ou en anglais selon la cliente.
- **Expédition Boxtal** :
  - étiquette créée depuis l'admin ;
  - n° de suivi enregistré dans la commande et envoyé à la cliente ;
  - statut mis à jour automatiquement par webhook.

## 6. Ce qui reste à décider plus tard

- **Paiement en plusieurs fois (Klarna)** : à activer dans Stripe, sans changer le code.
- **Ventes dans l'UE au-delà de 10 000 € par an** : la TVA du pays de la cliente s'applique alors (guichet unique OSS). À voir avec ton expert-comptable ; les taux par pays sont paramétrables.
- **Tarifs d'expédition réels** : à remplacer après simulation sur Boxtal. Les tarifs actuels sont indicatifs.
