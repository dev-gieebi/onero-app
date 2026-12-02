# Onero · Carte GESS — site vitrine React

Site internet animé d'Onero (charte nëro : blanc, noir, rouge #E30A17 · Quicksand + DM Sans).
React 18 + Vite 5, sans autre dépendance : toutes les animations sont en CSS et JavaScript natif.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
```

## Mettre en ligne

```bash
npm run build      # crée le dossier dist/
```

Envoyez le **contenu de `dist/`** sur l'hébergement (LWS, Hostinger, Vercel, Netlify…).
La navigation utilise des ancres (`#carte`, `#hubs`…) : aucune règle de réécriture serveur n'est nécessaire,
et le site fonctionne aussi dans un sous-dossier (`base: './'` dans `vite.config.js`).

## Pages

| Ancre | Page |
|---|---|
| `#accueil` | Héros animé, comparateur GEF → GESS, chiffres, services, carte, citation |
| `#ecosysteme` | Orbite des 7 services + circuit de l'argent |
| `#carte` | Carte GESS 3D, parcours en 4 étapes, FAQ |
| `#hubs` | Schéma des 5 hubs du Grand Libreville |
| `#adherer` | Formulaire d'adhésion en 4 étapes |
| `#connexion` | Espace connecté (lien dans le pied de page et le menu mobile) |

### Espace connecté

Quatre profils, repris de la matrice des rôles du cahier des charges :

- **Membre** : carte GESS, solde, épargne, crédit à 2 %, assurance GESCO, bouton SOS ONERO_CARE (à maintenir appuyé), recharge Mobile Money avec écran d'attente USSD (compte à rebours de 90 s), QR de paiement, historique.
- **Prestataire agréé** : portefeuille marchand, scan d'une carte, demande de reversement, encaissements.
- **Agent terrain** : pointage géolocalisé, enrôlements du jour, synchronisation hors ligne, tournée GreenBox.
- **Administration** : cockpit (cotisations, membres par hub, encours crédit, alertes SOS, validation KYC).

Connexion de démonstration : tout numéro Airtel/Moov valide (074, 077, 062, 066) ou un identifiant `ONR-XXX-26-XXXXXX`
avec n'importe quel code PIN à 4 chiffres. Pour l'administration, un e-mail valide et un mot de passe de 6 caractères minimum.

## Brancher le backend

Les endroits à relier à l'API sont marqués `TODO` :

- `src/pages/Espace.jsx` → `submit()` du formulaire de connexion (`POST /api/v1/auth/login`, JWT).
- `src/pages/Espace.jsx` → `Recharge` (initialisation SingPay + webhook/polling).
- `src/pages/Adherer.jsx` → `submit()` (création de la demande d'adhésion).

Toutes les données affichées dans l'espace connecté sont des **exemples**, à remplacer par les réponses de l'API.

## Structure

```
src/
├── App.jsx              navigation entre pages, rideau de transition, session
├── NavContext.js        contexte : go(page), page active, session
├── data/content.js      tous les textes : services, hubs, FAQ, contact
├── hooks/motion.js      apparition au scroll, détection d'affichage, courbes d'animation
├── components/
│   ├── Loader.jsx       intro (le logo s'assemble puis l'écran s'ouvre)
│   ├── Veil.jsx         transition de page (rideaux noir + rouge)
│   ├── Cursor.jsx       curseur sur mesure + boutons aimantés
│   ├── Nav.jsx          barre de navigation, progression, menu mobile
│   ├── Footer.jsx       pied de page (avec le lien « Se connecter »)
│   ├── GessCard.jsx     carte GESS 3D + QR
│   ├── Counter.jsx      chiffres qui comptent
│   ├── Sprite.jsx       logo et icônes SVG
│   └── Ui.jsx           Btn, Link, Split, Icon, Wordmark…
├── pages/               Home, Ecosysteme, Carte, Hubs, Adherer, Espace
└── styles/              global.css (site) + espace.css (espace connecté)
```

Modifier un texte : `src/data/content.js`. Modifier une couleur : variables en tête de `src/styles/global.css`.

## Accessibilité

Toutes les animations se coupent si l'appareil demande moins de mouvement (`prefers-reduced-motion`).
Le curseur personnalisé n'apparaît qu'avec une souris ; sur écran tactile, le comportement normal est conservé.
