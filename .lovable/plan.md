## Objectif

Créer une plateforme d'investissement professionnelle : site vitrine public, espace membre complet, dépôts/retraits manuels en crypto validés par un administrateur, plans à rendement, parrainage et back-office admin.

## Backend (Lovable Cloud)

Activation de Lovable Cloud (base de données, comptes utilisateurs, stockage des preuves de paiement, logique serveur).

Tables principales :
- `profiles` — nom complet, email, pays, code de parrainage, parrain, date d'inscription
- `user_roles` — rôles séparés (`user`, `admin`) avec fonction sécurisée `has_role` (jamais de rôle dans le profil)
- `wallets` — solde disponible, solde investi, total gains, total retiré
- `plans` — nom, montant min/max, % de rendement, durée, fréquence des gains
- `investments` — plan, montant, statut (actif/terminé), date de fin, gains cumulés
- `earnings` — gains crédités jour par jour (traçabilité)
- `deposits` — montant, méthode (BTC/USDT/ETH/virement), hash/preuve, statut (en attente/validé/rejeté)
- `withdrawals` — montant, adresse de destination, statut, note admin
- `transactions` — journal unifié de tous les mouvements
- `payment_methods` — adresses de dépôt affichées aux utilisateurs (gérées par l'admin)
- `referral_commissions` — commissions de parrainage

Chaque table : GRANT explicites, RLS activée, policies limitant l'utilisateur à ses propres données, accès total pour l'admin via `has_role`.

Règles métier (côté serveur uniquement, non falsifiables) :
- Un dépôt validé par l'admin crédite le solde
- Un investissement débite le solde disponible et vérifie les bornes du plan
- Un retrait est bloqué si le solde est insuffisant ; le montant est gelé à la demande
- Une commission de parrainage (ex. 5 %) est versée au parrain au premier dépôt validé du filleul
- Les gains sont calculés à la demande/au chargement selon le temps écoulé, sans possibilité de double crédit

## Pages publiques

- `/` Accueil : hero, chiffres clés, présentation des plans, étapes d'inscription, témoignages, FAQ, CTA
- `/plans` Détail des plans d'investissement
- `/about` À propos
- `/faq` Questions fréquentes
- `/contact` Formulaire de contact
- `/auth` Inscription / connexion (email + mot de passe, prise en charge du lien de parrainage `?ref=`)
- `/reset-password` Réinitialisation du mot de passe

## Espace membre (protégé)

- `/dashboard` — soldes, investissements actifs, gains, derniers mouvements
- `/dashboard/invest` — souscrire à un plan
- `/dashboard/deposit` — choisir la méthode, voir l'adresse, envoyer le justificatif
- `/dashboard/withdraw` — demander un retrait
- `/dashboard/transactions` — historique complet avec filtres
- `/dashboard/referrals` — lien de parrainage, filleuls, commissions
- `/dashboard/settings` — profil et mot de passe

## Back-office admin (protégé par rôle)

- Validation / rejet des dépôts et des retraits
- Liste des utilisateurs, consultation et ajustement des soldes
- Création et modification des plans
- Gestion des adresses de paiement
- Statistiques globales

## Design

Style fintech sombre et haut de gamme : fond bleu nuit profond, accents verts/dorés, typographie moderne, cartes en verre dépoli, graphiques de rendement, entièrement responsive. Tous les tokens de couleur définis dans le design system.

## Détails techniques

Routes TanStack Start ; espace membre sous `_authenticated`, admin sous un layout supplémentaire vérifiant le rôle. Toute la logique sensible (validation, crédits, calcul des gains) dans des server functions authentifiées, avec validation Zod. Métadonnées SEO propres par page.

## Note importante

Le site source `jacyjayne.sbrbot.trading` n'était pas accessible ; le clone est reconstruit d'après les standards de ce type de plateforme. Les paiements sont manuels (aucun encaissement automatique) — vous validez chaque transaction depuis l'admin.
