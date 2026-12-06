# Benchmark — feuille de route validée le 6 décembre 2026

Priorité décidée par Cyril : finaliser et valider les résultats du benchmark habitation avant de développer l'importation des contrats.

## Phase 1 — pilote habitation
- [x] Validation des tarifs et doublons (30b02ff).
- [x] Conclusions prudentes calculées côté application (e4f3ce4).
- [x] Endpoint structuré isolé déployé : komptes-test-benchmark-v2 (73b8473).
- [x] Raccordement TEST et recette authentifiée du JSON structuré : commit d824ff1, confirmation utilisateur le 6 décembre 2026.
- [ ] Recherche automatique d'offres réelles, sources et dates vérifiables ; devis requis si prix personnalisé indisponible. Aucun tarif inventé.
- [ ] Recette comparative : garanties, franchises, exclusions, économies, actions, persistance et synchronisation.
- [ ] Validation explicite par Cyril des résultats et de l'UX.

## Phase 2 — intégration du contrat (après validation phase 1)
- [ ] Import PDF/photo/scan et saisie manuelle guidée dès la création ou ultérieurement.
- [ ] Extraction structurée, minimisation des données personnelles, validation utilisateur et provenance par champ.
- [ ] Conservation privée et synchronisation sécurisée, détection des évolutions tarifaires.

## Phase 3 — généralisation
- [ ] Décliner les critères par poste : auto, mutuelle, énergie, internet, téléphonie, abonnements, etc.
- [ ] Recette par domaine avant production.

Contraintes : production V3.7 intacte, identité Tropical Sunset conservée, aucun coût API nouveau sans accord, aucune économie confirmée sans validation réelle. Endpoint v2 raccordé et validé par Cyril. Exploration manuelle supprimée (60a8079). Recherche automatique encore à développer.

## Suivi opérationnel
Onglet KOMPTES du Google Sheets Applis - Feuille de route : https://docs.google.com/spreadsheets/d/1S1HIWxnurVKxUUe6IJ5LLP6Qv84xi_WxbYwLGEjTimE/edit#gid=93827 . Tableau KOMPTES_Roadmap, références stables. Mettre à jour les statuts, notes et dates à chaque évolution vérifiée du projet ; ajouter les nouvelles actions au tableau. Le registre Sheets sert au pilotage, GitHub conserve les preuves techniques.

## Cadrage fonctionnel validé par Cyril — 2026-12-06
KOMPTES détecte des opportunités, sans ambition d'exhaustivité. Remonter quelques offres pertinentes avec assureur, tarif réel ou indicatif si disponible, principales garanties, points de vigilance essentiels et lien officiel pour approfondir. Ne pas rechercher systématiquement tous les détails contractuels. Aucun prix inventé, aucune équivalence garantie sur données partielles. La souscription officielle se fait hors KOMPTES ; seule l'actualisation du budget après confirmation du contrat réel reste interne. Cible indicative proposée : 3 à 5 offres, sans quota obligatoire. Prioriser un parcours fonctionnel de bout en bout plutôt que le perfectionnement excessif du comparateur.
