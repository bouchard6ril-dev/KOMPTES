# Feuille de route
1. Déploiement GitHub Pages et validation visuelle et fonctionnelle Mac/iPhone.
2. Authentification Supabase, RLS et synchronisation privée.
3. Historique complet, cycles de provisions, échéances et notifications.
4. Comparateur multicritère, critères éliminatoires, recherche sourcée et recommandations.
5. Import documentaire sécurisé et intégration Hop !.
Ne pas modifier l'identité V2 sans validation. Aucun devis fictif présenté comme réel.


## Priorité UX avant étape 3 — 2026-12-05
Demande utilisateur : simplifier les parcours qui nécessitent 3 ou 4 étapes. Auditer les interactions existantes sur Mac et smartphone, viser 1 à 2 interactions pour les actions courantes (hors saisie), édition directe des montants, ajout rapide, historique et provisions accessibles depuis les postes, sauvegarde automatique des saisies valides. Garder les protections des opérations destructives, identité visuelle validée et synchronisation V3.7. Développer et tester hors production avant publication. Les solutions UX précises restent à valider.

### Direction UX immersive V3.8
Exigence utilisateur : « je veux une experience immersive ». Pistes de conception à valider : tableau de bord vivant, feedback immédiat, édition directe, détails progressifs, animations utiles et sobres respectant prefers-reduced-motion, visualisation des objectifs et recommandations contextuelles non intrusives. Préserver la palette Tropical Sunset, les assets verrouillés, la compacité mobile et la synchronisation validée. Ne pas ajouter de friction, de gamification culpabilisante ni de navigation superflue. Prototyper hors production.

### Direction artistique approuvée — 2026-12-05
Retour utilisateur positif (« et bie voilà ! ») sur la maquette Tropical Sunset immersive : paysage panoramique coucher de soleil, jauge circulaire centrale, quatre tuiles photographiques plein fond, textes et montants superposés, profondeur, couleurs turquoise/mangue/corail/prune. Rejet des pictogrammes, photographies clichés et esthétique rétro. Conserver le logo officiel verrouillé. Maquette de référence, non interface fonctionnelle validée. Asset : immersive_app_ui_mockup_tropical_sunset_gradient.png (copie durable GitHub non encore établie).

### Référence graphique TEST Sunset 9
Retour utilisateur positif (« beaucoup mieux ») sur test/sunset9.html, commit 25258c2bd8221f745f64a6761cf8e897b9c46472. Ressources originales dans test/sunset-original.css. Préserver paysage océanique continu, logo sans cartouche ni halo, luminosité et quatre tuiles. Ne pas modifier ces éléments sans accord. Prochaine priorité : simplification des interactions. Prototype isolé, non validé pour production.

### Sunset 10 — validation utilisateur 05/12/2026
Prototype test/sunset10.html, commit 1c9984cde27226a841744e5ae5aefb817721966b. Les quatre tests utilisateur sont validés : navigation par tuile, modification électricité, ajout dans Mes envies, recalcul du reste à vivre. Préserver la référence graphique Sunset 9. Prochaine étape : intégrer la nouvelle UX dans une branche de recette avec les fonctionnalités et la synchronisation V3.7, vérifier non-régression et isolation des données avant promotion. Production inchangée. Validation actuelle limitée au prototype local.

### V3.8 recette synchronisée — 05/12/2026
Candidat test/recette38.html, commit 767feb2a022056e663d744bb6e93094d9ec4d9d8. Utilisateur confirme les cinq tests : budget identique Mac/iPhone, modification électricité Mac 110 €, propagation iPhone, modification iPhone 115 €, propagation Mac. Validation bidirectionnelle en TEST. Production V3.7 inchangée. Avant promotion : non-régression hors ligne, conflit/archives, fonctions avancées, contrôle des clés et RPC PROD, stratégie cache PWA et retour arrière. Ne pas transférer le budget TEST en PROD.
