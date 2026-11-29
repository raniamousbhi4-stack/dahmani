---
name: Dahmani Creator Studio
description: Direction artistique d'exception inspirée de l'univers professionnel d'Adobe Illustrator et du Graphic Design contemporain.
colors:
  primary: "#FF7A00"
  primary-glow: "rgba(255, 122, 0, 0.35)"
  gold: "#FFB703"
  vector-blue: "#2563EB"
  vector-cyan: "#00D2FF"
  neutral-bg-deep: "#08090C"
  neutral-bg-primary: "#0B0E14"
  neutral-bg-card: "#141824"
  neutral-bg-card-hover: "#191E2D"
  text-pure: "#FFFFFF"
  text-primary: "#F1F5F9"
  text-secondary: "#94A3B8"
  text-muted: "#8A99AD"
typography:
  display:
    fontFamily: "Syne, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontWeight: 400
    lineHeight: "1.6"
  mono:
    fontFamily: "Space Grotesk, monospace"
    fontWeight: 600
rounded:
  sm: "8px"
  md: "14px"
  lg: "22px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "36px"
  xl: "60px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-bg-deep}"
    rounded: "{rounded.full}"
    padding: "16px 32px"
---

# Design System: Dahmani Creator Studio

## Overview

**Creative North Star: "The Vector Artisan Studio"**

Le système de design de Dahmani Creator fusionne la rigueur géométrique et la virtuosité technique d'Adobe Illustrator avec les standards éditoriaux les plus pointus d'Awwwards et Behance. Conçu pour mettre en avant une autorité artistique immédiate dès les trois premières secondes, l'espace visuel traite l'écran comme un plan de travail digital (*Artboard Canvas*) où chaque repère, tracé de Bézier et proportion obéit à une intention graphique délibérée.

L'expérience évite les templates standardisés et les néons génériques au profit d'un contraste organique et luxueux : une toile obsidienne mate ultra-sombre relevée par des accents chauds d'ambre et d'or solaire emblématiques d'Illustrator, rythmée par la précision bleutée des repères vectoriels.

**Key Characteristics:**
- **Artboard Precision :** Micro-points d'ancrage vectoriels (`.card-anchor`) aux quatre coins des cartes qui s'illuminent au survol.
- **Typographic Authority :** Trio expressif avec `Syne` pour les titres architecturaux, `Plus Jakarta Sans` pour un corps de texte d'une pureté suisse, et `Space Grotesk` pour les coordonnées techniques.
- **Authentic Artifact First :** L'interface sublime les réalisations réelles de Behance sans jamais inventer de fausses créations ni dénaturer les compositions d'origine.

---

## Colors

### Primary & Brand Accents
- **Illustrator Amber Flame (`--ai-amber: #FF7A00`) :** L'accent maître. Utilisé pour les boutons d'appel à l'action principaux, les points d'ancrage actifs, le curseur magnétique et les lueurs chaudes.
- **Warm Solar Gold (`--ai-gold: #FFB703`) :** Teinte secondaire d'enrichissement pour les dégradés dynamiques et les statuts d'excellence.
- **Illustrator Copper (`--ai-copper: #E65100`) :** Base sombre pour les dégradés profonds.

### Vector Precision & Behance Accents
- **Vector Selection Blue (`--vector-blue: #2563EB`) :** Rappelle la couleur des tracés actifs et des poignées de tangence dans Illustrator.
- **Vector Cyan Anchor (`--vector-cyan: #00D2FF`) :** Utilisé pour les sélections actives, tags d'accentuation et repères géométriques.
- **Behance Brand Blue (`--be-blue: #0057FF`) :** Réservé exclusivement aux liens directs et au badge officiel Behance.

### Canvas & Neutral Hierarchy
- **Deep Obsidian Slate (`--bg-deep: #08090C`) :** Fond principal, offrant un noir riche et feutré qui évite la dureté du `#000000` pur.
- **Artboard Card Surface (`--bg-card: #141824`) :** Surface des conteneurs, cartes de services et panneaux d'outils.
- **Card Hover Surface (`--bg-card-hover: #191E2D`) :** Élévation interactive au survol.
- **Text Pure (`--text-pure: #FFFFFF`) :** Titres principaux, score de contraste 18.5:1.
- **Text Primary (`--text-primary: #F1F5F9`) :** Sous-titres et introductions.
- **Text Secondary (`--text-secondary: #94A3B8`) :** Corps de texte et descriptions de projets.
- **Text Muted (`--text-muted: #8A99AD`) :** Métadonnées, dates et labels secondaires (conforme WCAG AA à 5.6:1).

---

## Typography

### Display (`Syne`)
- **Usage :** Titres de sections (`h2`), grands titres hero (`h1`), marques de modules et titres de cartes principales.
- **Caractère :** Sculptural, contemporain, haute personnalité artistique sans compromis de lisibilité.
- **Tracking :** Naturel à `-0.01em` (jamais d'espacement forcé qui déformerait les proportions des glyphes).

### Body (`Plus Jakarta Sans`)
- **Usage :** Paragraphes, descriptions de projets, détails des compétences, champs de saisie du formulaire.
- **Caractère :** Géométrique, moderne, hauteur d'x généreuse, optimisé pour les écrans haute densité.

### Mono & Technical (`Space Grotesk`)
- **Usage :** Coordonnées d'artboard, pourcentages d'outils, étiquettes techniques, compteurs de filtres et boutons d'action compacts.
- **Caractère :** Précis, architectural, équilibré.

---

## Layout

- **Container Max-Width :** `1360px` avec gouttières fluides `clamp(20px, 4vw, 48px)`.
- **Vertical Spacing :** Rythme de section généreux avec `clamp(75px, 9vw, 135px)`.
- **Grid Systems :**
  - Galerie portfolio : Grille asymétrique 2 colonnes avec mise en avant sur pleine largeur pour les projets phares.
  - Compétences : Double colonne avec panneau outils (Creative Cloud) à gauche et matrice de savoir-faire à droite.
  - Contact : Grille équilibrée 2 colonnes (coordonnées directes et formulaire de brief).
- **Responsive Breakpoints :** `480px`, `600px`, `768px`, `992px`, `1024px`, `1200px`.

---

## Elevation & Depth

- **Tonal Layering :** Pas d'ombres découpées brutales. La profondeur est assurée par la stratification des teintes (`#08090C` ➔ `#11141D` ➔ `#141824`) et de fines bordures translucides `rgba(255, 255, 255, 0.08)`.
- **Card Shadows :** `0 16px 40px -10px rgba(0, 0, 0, 0.75)` avec halo ambre subtil au survol `0 24px 50px -10px rgba(255, 122, 0, 0.18)`.
- **Ambient Lighting Mesh :** Trois orbes de lumière floutés à 80px en arrière-plan (ambre `#FF7A00`, bleu vectoriel `#2563EB`, or solaire `#FFB703`) animés très lentement pour créer une respiration organique.

---

## Shapes

- **Borders & Micro-Frames :**
  - Boutons d'action : `rounded-full (9999px)` pour un contact tactile immédiat.
  - Cartes et conteneurs : `14px` à `22px` avec micro-points d'ancrage vectoriels carrés de `5×5px` aux sommets.
  - Badges logiciels : `10px` avec bordure fine assortie à la couleur de chaque outil Adobe.
- **Curseur Personnalisé :**
  - Point central ambre vif (`8px`) avec lueur.
  - Anneau magnétique suiveur (`38px`) qui s'adapte dynamiquement selon la zone survolée (affichage d'un libellé interactif comme `EXPLORER`, `OUVRIR`, `VOIR`).

---

## Components

### 1. Bouton Primaire (`.btn-primary`, `.btn-submit`, `.btn-send-direct`)
- Dégradé signature : `linear-gradient(135deg, #FF7A00 0%, #FF9E00 45%, #FFB703 100%)`.
- Texte : `#08090C` gras ultra-lisible.
- Ombre portée : `0 10px 30px rgba(255, 122, 0, 0.35)`.
- Hover : Translation `translateY(-3px)` et intensification de la lueur `rgba(255, 122, 0, 0.55)`.

### 2. Filtres de Réalisations (`.filter-btn`)
- État inactif : Fond verre sombre `rgba(17, 20, 34, 0.6)` avec bordure subtile.
- État actif : Ambre Illustrator plein `#FF7A00` avec texte sombre `#08090C` et lueur ambre.

### 3. Cartes Logicielles (`.software-card`)
- Carte individuelle avec puce officielle aux teintes de la Creative Cloud (Ai, Ps, Id, Ae, Fg, Pr).
- Jauge de niveau avec dégradé dédié à l'identité chromatique du logiciel.

### 4. Modale Quick-View (`.project-modal`)
- Dialogue centré avec `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modalTitle"`.
- Bouton fermer tactile conforme de `44×44px`.
- Fermeture automatique par clic extérieur ou touche `Échap`.

---

## Do's and Don'ts

### Do's
- **DO** utiliser exclusivement les images et données des 16 projets vérifiés sur le profil Behance officiel de Dahmani Creator.
- **DO** préserver une hiérarchie typographique limpide avec `Syne` pour les titres et `Plus Jakarta Sans` pour le corps.
- **DO** maintenir les 4 micro-points d'ancrage vectoriels sur les composants interactifs majeurs.
- **DO** vérifier que tout nouveau texte respecte le ratio de contraste minimal de 4.5:1 sur fond sombre.
- **DO** conserver des transitions d'opacité souples même en mode `prefers-reduced-motion`.

### Don'ts
- **DON'T** jamais réintroduire de numérotation devant les pages ou les sections (pas de `01`, `02`, `03` devant *Accueil*, *À Propos*, etc.).
- **DON'T** jamais ajouter de champ de budget dans le formulaire de brief.
- **DON'T** jamais remplacer les projets réels par des mockups générés par IA ou des visuels de banques d'images tierces.
- **DON'T** utiliser de dégradés rose néon ou violet criard qui pollueraient la palette Illustrator ambre et or.
- **DON'T** utiliser d'émojis mobiles système pour les compétences stratégiques ; utiliser exclusivement les icônes vectorielles SVG.
