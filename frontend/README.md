 # Application de Gestion des Salles de Cours

Une application web moderne pour la gestion des salles de cours et TD, développée avec HTML, CSS et JavaScript vanilla.

## 🎯 Fonctionnalités

### 📊 Tableau de bord
- **Vue d'ensemble** avec cartes statistiques en temps réel
- **Graphiques d'occupation** interactifs
- **Réservations récentes** avec statuts
- **Salles disponibles** avec filtres
- **Actions rapides** pour ajouter des salles et créer des réservations

### 🏢 Gestion des Salles
- **Liste complète** de toutes les salles avec informations détaillées
- **Filtres avancés** par statut, capacité et équipements
- **Recherche** par nom de salle
- **Ajout/Modification/Suppression** de salles via modals
- **Pagination** pour une navigation fluide

### 📈 Statistiques
- **Graphiques multiples** (barres, lignes, circulaires)
- **Métriques clés** d'utilisation
- **Filtres par période** (semaine, mois, trimestre, année)
- **Tableaux de données** détaillés avec tri
- **Export** en PDF, Excel et CSV

## 🎨 Design et UX

### Charte graphique
```css
--primary: #2563eb;     /* Bleu principal */
--secondary: #64748b;   /* Gris bleuté */
--success: #10b981;     /* Vert succès */
--warning: #f59e0b;     /* Orange alerte */
--danger: #ef4444;      /* Rouge erreur */
--light: #f8fafc;       /* Gris très clair */
--dark: #1e293b;        /* Gris très foncé */
--white: #ffffff;       /* Blanc */
```

### Composants réutilisables
- **Stats Card** : Cartes de statistiques avec icônes et animations
- **Room Card** : Affichage des salles avec statuts et équipements
- **Modal** : Fenêtres modales pour formulaires et confirmations
- **Chart** : Graphiques interactifs avec Chart.js
- **Sidebar** : Navigation latérale responsive
- **Navbar** : Header avec notifications et profil

## 📁 Structure des fichiers

```
frontend/
├── index.html                 # Page d'accueil
├── pages/
│   ├── dashboard/
│   │   ├── dashboard.html     # Tableau de bord
│   │   └── dashboard.js       # Logique du dashboard
│   ├── rooms/
│   │   ├── rooms.html         # Gestion des salles
│   │   └── rooms.js          # Logique des salles
│   └── statistics/
│       ├── statistics.html    # Page statistiques
│       └── statistics.js     # Logique des statistiques
├── assets/
│   ├── css/
│   │   ├── main.css          # Styles principaux
│   │   └── components.css    # Composants réutilisables
│   ├── js/
│   │   └── main.js          # Fonctions utilitaires
│   └── images/              # Images et icônes
└── README.md                # Documentation
```

## 🚀 Installation et utilisation

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Serveur web local (optionnel, pour éviter les problèmes CORS)

### Démarrage rapide
1. Clonez ou téléchargez le projet
2. Ouvrez `frontend/index.html` dans votre navigateur
3. Naviguez vers les différentes sections via le menu latéral

### Avec un serveur local (recommandé)
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js (si vous avez npx)
npx serve frontend

# Avec PHP
php -S localhost:8000 -t frontend
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 💾 Données de test

L'application inclut des données de test complètes :

### Salles (10 salles)
- **Capacités variées** : 15, 30, 50, 100 places
- **Statuts différents** : Disponible, Occupée, Maintenance
- **Équipements** : Projecteur, Tableau, WiFi, Climatisation, Ordinateurs
- **Informations complètes** : Nom, numéro, étage, description

### Réservations
- **Réservations récentes** avec dates et heures
- **Statuts** : Confirmée, En cours, Annulée
- **Données de test** pour les graphiques

### Statistiques
- **Données d'occupation** par salle
- **Taux d'utilisation** calculés
- **Réservations par jour** de la semaine
- **Utilisation des équipements**

## 🔧 Fonctionnalités techniques

### JavaScript vanilla
- **Modularité** : Fonctions réutilisables et bien organisées
- **Gestion d'état** : Données centralisées et synchronisées
- **Validation** : Formulaires avec validation côté client
- **Animations** : Transitions fluides et feedback visuel

### CSS moderne
- **Variables CSS** pour la cohérence des couleurs
- **Grid et Flexbox** pour des layouts responsives
- **Animations** et transitions pour l'UX
- **Design mobile-first** avec breakpoints

### Composants interactifs
- **Modals** avec overlay et fermeture
- **Filtres** en temps réel
- **Pagination** avec navigation
- **Graphiques** interactifs avec Chart.js
- **Recherche** instantanée

## 📱 Responsive Design

L'application est entièrement responsive :

- **Desktop** : Layout complet avec sidebar fixe
- **Tablet** : Sidebar rétractable
- **Mobile** : Menu hamburger, cartes empilées

## 🎯 Points forts

### UX/UI
- **Interface intuitive** avec navigation claire
- **Feedback visuel** sur toutes les actions
- **États de chargement** avec spinners
- **Messages d'erreur** clairs et utiles
- **Confirmations** avant suppressions

### Performance
- **Chargement rapide** sans framework lourd
- **Code optimisé** et bien structuré
- **Images optimisées** et fallbacks
- **Cache intelligent** des données

### Accessibilité
- **Navigation clavier** complète
- **Contrastes** respectés
- **Labels** et aria-labels appropriés
- **Structure sémantique** HTML

## 🔮 Fonctionnalités futures

### Backend
- **API REST** pour la persistance des données
- **Base de données** (PostgreSQL, MySQL)
- **Authentification** utilisateurs
- **Notifications** en temps réel

### Fonctionnalités avancées
- **Calendrier** de réservations
- **Notifications** push
- **Rapports** automatisés
- **API** pour intégrations

### Améliorations UX
- **Drag & drop** pour les réservations
- **Mode sombre** / thème personnalisable
- **Animations** plus avancées
- **PWA** (Progressive Web App)

## 🤝 Contribution

### Structure du code
- **HTML sémantique** et accessible
- **CSS modulaire** avec variables
- **JavaScript fonctionnel** et réutilisable
- **Commentaires** explicatifs

### Bonnes pratiques
- **Code propre** et bien indenté
- **Noms explicites** pour les variables et fonctions
- **Séparation des responsabilités**
- **Gestion d'erreurs** appropriée

## 📄 Licence

Ce projet est fourni à des fins éducatives et de démonstration.

## 👨‍💻 Développement

### Technologies utilisées
- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes et responsives
- **JavaScript ES6+** : Logique interactive
- **Chart.js** : Graphiques interactifs
- **Font Awesome** : Icônes

### Architecture
- **Composants réutilisables**
- **Fonctions utilitaires** centralisées
- **Gestion d'état** simple et efficace
- **Séparation** claire des responsabilités

---

**Application de Gestion des Salles** - Une solution moderne et intuitive pour la gestion des espaces éducatifs.