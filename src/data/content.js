// Contenus du site Onero (sources : flyer GESS, cahier des charges, charte nëro).
// Les éléments marqués « exemple » sont à faire valider par le client.

export const VIEWS = ['accueil', 'ecosysteme', 'carte', 'hubs', 'adherer']

export const NAMES = {
  accueil: 'Accueil',
  ecosysteme: 'Écosystème',
  carte: 'Carte GESS',
  hubs: 'Nos hubs',
  adherer: 'Adhérer',
}

export const CONTACT = {
  phone: '+241 077 800 573',
  phoneHref: 'tel:+241077800573',
  address: 'Libreville / Akanda',
  site: 'onero-gabon.com',
  siteHref: 'https://onero-gabon.com',
}

export const PRICE = '15 000'

export const SERVICES = [
  {
    id: 'bank', n: 'Onero_Bank', c: 'Inclusion bancaire',
    s: "Compte gratuit et crédit d'équipement à 2 %.",
    d: "Un compte gratuit sur votre téléphone. Votre solde, votre épargne et votre historique en FCFA. Et un crédit d'équipement à 2 %, à dépenser chez les prestataires agréés du réseau.",
    p: ['Compte gratuit, en FCFA', 'Crédit fléché à 2 %', 'Reçu pour chaque opération'],
  },
  {
    id: 'care', n: 'ONERO_CARE', c: 'Santé connectée',
    s: "Triage d'urgence et SOS géolocalisé.",
    d: "Un questionnaire de triage classe l'urgence en quatre niveaux, même sans internet. Le bouton SOS envoie votre position à la régulation médicale. Sans données mobiles, l'alerte part par SMS.",
    p: ['Triage P1 à P4 hors ligne', 'SOS avec votre position', 'Relais SMS automatique'],
  },
  {
    id: 'gesco', n: 'GESCO', c: 'Micro-assurance',
    s: 'Habitation et santé, conformes CIMA.',
    d: "Une assurance habitation et santé pensée pour le foyer, conforme aux règles CIMA. La prime suit la taille de votre famille. Vous déclarez un sinistre en ligne, photo à l'appui.",
    p: ['Multirisque habitation', 'Santé et prévoyance', 'Attestation PDF immédiate'],
  },
  {
    id: 'green', n: 'GreenBox', c: 'Déchets valorisés',
    s: 'Vos déchets triés prennent de la valeur.',
    d: "Chaque bac de tri a son code. Nos agents pèsent le plastique, l'aluminium, le verre et l'organique. Votre tri peut vous rapporter un bonus sur votre portefeuille.",
    p: ['Bacs identifiés par QR code', 'Pesée à chaque tournée', 'Éco-bonus possible'],
  },
  {
    id: 'shop', n: 'La Souveraine', c: 'Marketplace',
    s: 'Produits locaux et artisans certifiés.',
    d: 'Produits vivriers, biens essentiels et services de nos prestataires agréés. Vous payez avec votre portefeuille, votre crédit à 2 % ou directement par Mobile Money.',
    p: ['Produits locaux et vivriers', 'Artisans certifiés', "Jusqu'à −30 % sur l'alimentaire"],
  },
  {
    id: 'taxi', n: 'Taxi Gab+', c: 'Mobilité',
    s: 'Trajets entre hubs à tarif communautaire.',
    d: "Des courses de proximité à tarif communautaire entre les hubs. Le prix s'affiche avant le départ. À l'arrivée, vous payez en scannant votre carte, sans espèces.",
    p: ['Prix connu avant le départ', 'Chauffeurs affiliés', 'Paiement par QR code'],
  },
  {
    id: 'amb', n: 'Ambassadeur', c: 'Revenu à vie',
    s: "Jusqu'à 3 M FCFA par an en parrainant.",
    d: "Votre identifiant Onero est aussi votre code de parrainage. Plus vous faites grandir le réseau, plus votre portefeuille Ambassadeur grandit, jusqu'à 3 millions de FCFA par an.",
    p: ['Identifiant = code parrain', 'Portefeuille Ambassadeur', "Jusqu'à 3 M FCFA / an"],
  },
]

// Codes hub : seul AKD vient du cahier des charges, les autres sont des exemples.
// x / y = position sur le schéma (viewBox 640 × 460), lx / ly = décalage de l'étiquette.
export const HUBS = [
  { c: 'LBV', n: 'Libreville', x: 186, y: 214, lx: -110, ly: 8, t: 'Le centre du réseau : inscriptions, prestataires agréés et marketplace La Souveraine.' },
  { c: 'AKD', n: 'Akanda', x: 204, y: 140, lx: 16, ly: -8, t: 'Notre adresse de référence avec Libreville. Inscriptions et accompagnement des foyers.' },
  { c: 'OWE', n: 'Owendo', x: 206, y: 292, lx: 16, ly: 6, t: 'Hub pilote au sud. Courses Taxi Gab+ de proximité vers Libreville.' },
  { c: 'NTM', n: 'Ntoum', x: 340, y: 206, lx: -20, ly: -18, t: "Hub pilote à l'est. Agents terrain équipés pour travailler hors connexion." },
  { c: 'KCB', n: 'Axe Kango / Cocobeach', x: 530, y: 300, lx: -175, ly: 36, t: 'Les zones éloignées. Tout fonctionne en 3G ou sans réseau, avec relais SMS pour les urgences.' },
]

export const FAQ = [
  ['Combien coûte la carte GESS ?', '15 000 FCFA par an. Vous payez avec Airtel Money ou Moov Money, directement depuis votre téléphone.'],
  ["Comment se passe l'inscription ?", "Vous remplissez le formulaire en ligne, ou un agent Onero passe chez vous. Il enregistre votre foyer, votre pièce d'identité et un selfie. Après vérification, vous recevez votre identifiant Onero."],
  ['Ma carte marche-t-elle sans internet ?', 'Oui, pour les petits achats : votre QR code porte une petite réserve hors ligne, plafonnée. Au-delà, le prestataire a besoin du réseau pour valider le paiement.'],
  ['Puis-je retirer le crédit à 2 % en espèces ?', "Non. Ce crédit sert uniquement à payer chez les prestataires agréés du réseau, par scan du QR code. C'est ce qui garde l'argent dans la communauté."],
  ['Mes données sont-elles protégées ?', 'Votre QR code ne montre jamais votre solde : il est chiffré et signé. Nous respectons la loi gabonaise n°025/2023 sur la protection des données personnelles.'],
  ['Qui est derrière Onero ?', 'Le réseau communautaire ONG Onero, avec OGS SAS comme bras opérationnel sur le terrain.'],
]

export const STEPS = [
  ['Inscription', 'En ligne ou avec un agent Onero chez vous : votre foyer, votre téléphone, votre position.'],
  ['Vérification', "Pièce d'identité et selfie. Nous validons et créons votre identifiant Onero."],
  ['Activation', 'Vous payez 15 000 FCFA par Airtel Money ou Moov Money, puis confirmez sur votre téléphone.'],
  ['Accès complet', "Carte active, QR code prêt, portefeuille ouvert. Tout l'écosystème est à vous."],
]
