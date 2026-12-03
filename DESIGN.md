---
name: Dahmani Creator Studio
description: Direction artistique d'exception contemporaine ancrée sur une palette Champagne Gold & Midnight Navy (#f7d48d & #101a2c), logo officiel unifié et chorégraphie d'animation Barba.js, GSAP 3 et Lenis.
colors:
  primary: "#f7d48d"
  primary-glow: "rgba(247, 212, 141, 0.35)"
  gold-light: "#fae4b2"
  gold-dark: "#dfb96c"
  vector-navy: "#1c2e4a"
  behance-blue: "#0057FF"
  neutral-bg-deep: "#101a2c"
  neutral-bg-primary: "#0c1423"
  neutral-bg-secondary: "#142036"
  neutral-bg-card: "#182740"
  neutral-bg-card-hover: "#1f3150"
  text-pure: "#FFFFFF"
  text-primary: "#F8FAFC"
  text-secondary: "#CBD5E1"
  text-muted: "#94A3B8"
  text-dark: "#101a2c"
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

**Creative North Star: "The Champagne Gold & Midnight Obsidian Studio"**

Le système de design de Dahmani Creator incarne la quintessence du design graphique contemporain de calibre Awwwards et Behance. Entièrement articulé autour du contraste chromatique d'exception entre l'or champagne solaire (`#f7d48d`) et la profondeur architecturale du bleu nuit profond (`#101a2c`), l'interface met en majesté le logo officiel de marque (`assets/logo.png`) et orchestre une chorégraphie d'animation fluide propulsée par le trio **Lenis**, **GSAP 3 + ScrollTrigger**, et **Barba.js**.

Chaque surface, carte et élément interactif s'inscrit dans un univers de haute précision vectorielle où l'artisanat graphique rencontre la rigueur éditoriale.

**Key Characteristics:**
- **Signature Palette :** Contraste or champagne (`#f7d48d`) sur fond nuit obsidienne (`#101a2c`), atteignant un ratio de contraste impressionnant de 11.5:1 (bien au-delà des exigences WCAG AAA).
- **Official Brand Mark :** Le logo officiel `assets/logo.png` est intégré comme emblème principal dans le favicon, le preloader immersif, la navigation haute et le pied de page.
- **Cinematic Motion Trio :**
  - **Lenis Smooth Scroll :** Défilement inertiel soyeux et fluide sans aucune saccade.
  - **GSAP 3 + ScrollTrigger :** Révélations échelonnées (staggers) des cartes de projets, jauges de compétences et métriques Behance.
  - **Barba.js :** Transitions d'écran sans rechargement pour une navigation instantanée.
- **Authentic Artifact First :** L'interface présente exclusivement les 16 projets réels et vérifiés du profil Behance officiel (`https://www.behance.net/DahmaniCreator`).

---

## Colors

### Primary Gold & Champagne Identity
- **Champagne Gold (`--accent-gold / --ai-amber: #f7d48d`) :** La couleur d'accent maîtresse. Utilisée pour les boutons d'action, les bordures actives, les points d'ancrage, les jauges de compétences, les titres au survol et le curseur interactif.
- **Pale Gold Highlight (`--accent-gold-light: #fae4b2`) :** Teinte claire d'enrichissement pour les dégradés et les reflets de lumière.
- **Deep Warm Gold (`--accent-gold-dark: #dfb96c`) :** Teinte profonde pour les ombres dorées et transitions de dégradés.
- **Gold Glow (`--accent-gold-glow: rgba(247, 212, 141, 0.35)`) :** Lueur douce appliquée aux cartes et boutons interactifs.

### Canvas & Midnight Hierarchy
- **Midnight Obsidian Deep (`--bg-deep: #101a2c`) :** La toile de fond principale de l'ensemble du site.
- **Deep Canvas Shadow (`--bg-primary: #0c1423`) :** Teinte profonde d'arrière-plan pour contraster avec les sections clés.
- **Secondary Midnight Layer (`--bg-secondary: #142036`) :** Fond de sections alternées (Services, Behance).
- **Elevated Card Surface (`--bg-card: #182740`) :** Fond des conteneurs, cartes de projets, fiches d'outils et formulaire.
- **Interactive Card Hover (`--bg-card-hover: #1f3150`) :** Élévation interactive au survol.
- **Frosted Glass (`--bg-glass: rgba(16, 26, 44, 0.88)`) :** Fond semi-transparent avec flou de surface pour la navbar et la modale.

### Text Contrast Ratios
- **Text Pure (`--text-pure: #FFFFFF`) :** Titres d'impact (ratio 18.5:1 sur fond `#101a2c`).
- **Text Primary (`--text-primary: #F8FAFC`) :** Sous-titres et introductions.
- **Text Secondary (`--text-secondary: #CBD5E1`) :** Paragraphes de corps et descriptions de projets.
- **Text Muted (`--text-muted: #94A3B8`) :** Métadonnées et labels secondaires (5.8:1, conforme WCAG AA).
- **Text Dark (`--text-dark: #101a2c`) :** Typographie sombre posée sur les boutons et pastilles or (`#f7d48d`) (ratio 11.5:1).

---

## Typography

### Display (`Syne`)
- **Usage :** Titres de sections (`h2`), titres hero (`h1`), titres des fiches de réalisations.
- **Caractère :** Sculptural, avant-gardiste, haute personnalité artistique.
- **Tracking :** `-0.01em` naturel.

### Body (`Plus Jakarta Sans`)
- **Usage :** Paragraphes explicatifs, fiches descriptives, formulaire et modale.
- **Caractère :** Clarté géométrique, lisibilité optimale sur écran.

### Mono & Technical (`Space Grotesk`)
- **Usage :** Badges logiciels, étiquettes de catégories, pourcentages d'expertise, compteurs de filtres et coordonnées.
- **Caractère :** Précision géométrique et esprit studio de création.

---

## Motion & Transitions

- **Lenis Smooth Scroll (`lerp: 0.085`) :** Synchronisé au ticker GSAP (`lagSmoothing(0)`) avec `scroll-behavior: auto` sur `html` pour un défilement inertiel sans saccades.
- **Navigation Chrome & Repères :**
  - Barre de progression fine (`.scroll-progress-fill`, 2px or champagne) sous la navbar pilotée par `scaleX` au défilement.
  - Pilule coulissante (`.nav-sliding-pill`) suivant la section active dans la navigation bureau.
- **GSAP 3 + ScrollTrigger (contenu visible par défaut avec `immediateRender: false`) :**
  - **Hero Entrance :** Révélation échelonnée des lignes de titre masquées, compteurs métriques (`08`, `100%`), vitrine 3D avec parallaxe au scroll (`yPercent` + `scale`) et grille artboard avec repères de coupe.
  - **Progressive Image Reveals :** Apparition par masque `clip-path` et stabilisation d'échelle (`scale: 1.08 ➔ 1`) sur le portrait About, les 16 projets Selected Works et la vitrine Behance.
  - **Skills & Arsenal :** Spotlights dynamiques suivant le pointeur (`--mx`, `--my`), remplissage fluide des barres d'outils synchronisé au comptage des pourcentages, et activation interactive des 4 phases du processus créatif.
- **Micro-Interactions & Hover Craft :**
  - Aimant fluide `gsap.quickTo` sur `.magnet-elem` et inclinaison 3D `perspective(1100px)` sur `.tilt-element`.
  - Reflet diagonal or champagne (`::after`) au survol de tous les boutons d'action sans déplacement de cible.
- **Barba.js :** Rideau de transition studio (`.transition-curtain` avec `assets/logo.png`) pour les navigations entre vues, tout en laissant les ancres internes à Lenis.
- **Accessible Motion :** En mode `prefers-reduced-motion`, les déplacements spatiaux, parallaxes et boucles ambiantes sont supprimés tout en conservant des transitions d'opacité de 0.15s pour la lisibilité des états.

---

## Components

### 1. Logo Officiel (`assets/logo.png`)
- Intégré dans le favicon, le preloader d'introduction (`.preloader-logo-img`), l'entête de navigation (`.brand-logo-img`, 32×32px) et le pied de page (`.footer-logo-img`, 30×30px).

### 2. Boutons d'Action (`.btn-primary`, `.btn-talk`, `.btn-submit`, `.btn-send-direct`)
- Fond en dégradé champagne doré : `linear-gradient(135deg, #f7d48d 0%, #fae4b2 45%, #dfb96c 100%)`.
- Texte : `#101a2c` gras (contraste 11.5:1) avec reflet spéculaire au survol.
- Ombre d'élévation neutre : `0 10px 25px -5px rgba(0, 0, 0, 0.6)`.

### 3. Filtres de Réalisations (`.filter-btn`)
- Inactif : Fond verre bleu nuit `rgba(20, 32, 54, 0.72)` avec bordure or subtile.
- Actif : Or champagne plein `#f7d48d` avec texte bleu nuit `#101a2c` et ombre neutre d'élévation.

### 4. Arsenal Logiciel & Compétences (`.software-card`, `.comp-card`)
- Fiches individuelles avec points d'ancrage vectoriels dorés aux 4 coins (`.card-anchor`) et éclairage de surface interactif suivant le curseur (`--mx`, `--my`).
- État actif mis en avant (`.is-active` par défaut sur Adobe Illustrator, dynamique au survol).
- Jauges de niveau avec dégradé harmonisé or champagne (`#dfb96c` ➔ `#f7d48d` ➔ `#fae4b2`).
- Badges d'outils, icônes SVG homogènes et processus créatif interactif en 4 phases.

### 5. Modale Quick-View (`.project-modal`)
- Dialogue centré accessible (`aria-modal="true"`, retour de focus au déclencheur) avec bouton de fermeture tactile de 44×44px.
- Image de repli valide, liste des outils, animation échelonnée des métadonnées et lien direct vers l'étude de cas Behance.

---

## Do's and Don'ts

### Do's
- **DO** appliquer exclusivement la palette `#f7d48d` et `#101a2c` pour tous les nouveaux éléments et ajustements graphiques.
- **DO** préserver l'authenticité absolue des 16 projets Behance officiels de Dahmani Creator.
- **DO** utiliser `assets/logo.png` pour toute représentation de marque du studio.
- **DO** maintenir le ratio de contraste minimal WCAG AA (≥ 4.5:1) sur tous les textes.

### Don'ts
- **DON'T** jamais réintroduire de numérotation devant les pages ou les sections (`01`, `02`, `03` devant *Accueil*, *Services*, etc.).
- **DON'T** jamais réintégrer de champ ou radio bouton de budget dans le formulaire de brief.
- **DON'T** utiliser d'accents criards néon cyan ou rose désynchronisés du système de design or champagne.
- **DON'T** remplacer les créations graphiques de Behance par des images fictives ou générées.
