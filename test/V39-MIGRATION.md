# V3.9 — migration et recette

Production V3.8 intacte. TEST sync39.html (1eb8eba). Le validateur privé valid_budget39 est appliqué uniquement à test_budgets ; accepte saving, refuse demo=true. Aucun changement de droits publics.

Migration à exécuter après recette : sauvegarder la révision PROD courante, conserver identifiants, montants, historique, ledger, études et gains. Ajouter les notes de la source Google Sheets 13xL7Zr21HcCnef7_ZL6VzAFiDRijD2X1aqmls0E7KLs seulement si absence de note utilisateur ; cycles 12/24 selon source, jamais selon mois restants. Courses et essence deviennent envelope. Ajouter comptes épargne et réserve Apple uniquement si absents, vérifier soldes actuels avant import. Ne jamais copier le budget TEST en PROD. Ne pas publier de données financières dans les fichiers statiques.

Recette : connexion TEST, création compte fictif, dépense ajout/modification/suppression, versement horodaté, débit/recharge Apple, rechargement, Mac/iPhone, conflit, hors ligne, vérification PROD intacte. Après validation : sauvegarde et rollback, adaptation validateur PROD, promotion HTML et cache PWA, contrôle assets et endpoints, recette PROD.
