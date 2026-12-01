# KOMPTES V3 — 2026-12-02
Référence graphique : prototype V2 validé, palette Hop !, bandeau portefeuille souriant, cartes compactes, accueil unique. Reconstruction autonome à partir du prototype de conversation, sans source V2 externe retrouvée.

## Livré
HTML autonome, données fictives initiales, stockage local, export/import JSON, postes et périmètres, historique daté des montants, références annuelles, archivage/restauration, versements journalisés, comparatifs de devis manuels, échéances, simulation, gains tarifaires annualisés. Aucun service externe ni devis inventé.

## Contraintes verrouillées
Pas de refonte graphique sans accord, pas de régression, historique non destructif, validation avant changement de contrat, comparaison à garanties équivalentes, aucune comparaison commerciale des impôts, distinction simulation/réel. Mobile prioritaire, viewport sans zoom demandé.

## À faire
Tests navigateur et iPhone/Mac, validation visuelle V3, gestion des échéances calendaires et cycles de provision, historique des changements de catégorie et des provisions, scoring multicritère et critères éliminatoires détaillés, import documentaire sécurisé, recommandations contextualisées et recherche sourcée, notifications, intégration Hop !, authentification et synchronisation Supabase, PWA et GitHub Pages. Ne pas saisir de documents sensibles dans cette version locale. Le stockage navigateur n'est pas une sauvegarde durable : exporter régulièrement. Aucun déploiement effectué.

## Reprise
Ouvrir index.html dans un navigateur. Tester avec les données fictives, exporter avant toute réinitialisation. Vérifier la comparaison assurance auto 600 → 720 €, impact +120 €/an. Tester archive/restauration, versement, ajout de devis réel, export/import. Puis valider avant connexion à des services externes.

## Dépôt GitHub — version 3.1
Décompresser le ZIP et déposer son contenu à la racine du dépôt KOMPTES (branche main). Settings > Pages > Deploy from a branch > main > / (root) > Save. Le manifeste et le service worker préparent l'installation et le mode hors connexion après une première visite en ligne. Icônes provisoires. Tester sur Safari iPhone et Mac. Ne jamais committer de données personnelles ou de secrets. Le stockage reste local à chaque navigateur et origine.
