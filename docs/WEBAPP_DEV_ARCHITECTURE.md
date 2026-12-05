# WebApp_Dev — architecture commune
2026-12-04 — orientation validée par Cyril. Mise en production non autorisée avant tests.
## Portefeuille
Hop ! (existant), Mon KOMPTE (priorité actuelle), KAR (entretien véhicule), Santé (dépenses et remboursements), Voyage (vacances), autres selon besoins. Suivi poids : prototype abandonné, hors feuille de route.
## Audit lecture seule
Projet Hop existant, organisation WebApp_Dev Free. Création projet séparé refusée par limite de projets gratuits. Base 13 735 603 octets, tables public 1 040 384 octets, objets 4 495 426 octets, 2 utilisateurs. 20 tables public avec RLS; aucun grant direct anon relevé. 5 tables techniques sans policy ni grant client. Vue hop_task_state security_invoker. 6 fonctions SQL public, aucune exécutable par anon, seule hop_patch_task exécutable par authenticated. 7 Edge Functions actives, verify_jwt=false : contrôle interne à auditer avant intégration. Alertes pg_net dans public et protection mots de passe compromis désactivée. Quotas réseau non mesurés.
## Architecture proposée
Conserver Hop intact. Espaces de données distincts, accès via API serveur contrôlée, droits par utilisateur et application; ne pas confondre RLS propriétaire et isolation applicative. Aucun secret serveur dans GitHub ou navigateur. Santé : données minimales, aucun détail médical partagé, évaluation confidentialité spécifique avant développement. Passerelle avec liste blanche des événements, consentement, identifiant idempotent, journal, source canonique et prévention des boucles. Exemples KAR->Hop échéance, KAR->KOMPTE provision, Santé->KOMPTE reste à charge, Voyage->Hop tâches, Voyage->KOMPTE budget. Aucun échange actif actuellement.
## Gates
1. Audit code Edge Functions, authentification, quotas réseau, sauvegarde restaurable et tests Hop.
2. Préparer migration additive KOMPTE, sans modifier tables, fonctions, configuration ni OAuth Hop.
3. Tester droits anonymes, utilisateurs distincts, applications distinctes, conflits Mac/iPhone, restauration et non-régression Hop.
4. Activer synchronisation KOMPTE puis passerelle minimale sur validation des tests.
5. Futures applications après validation de leurs besoins.
Aucune donnée réelle ni secret dans ce document public. Aucun changement Supabase effectué. Ce document est la référence commune initiale, à déplacer vers un dépôt d'architecture dédié si disponible, sans créer de copies concurrentes.

## Clarification de périmètre — 2026-12-04
KAR, Santé, Voyage et leurs interactions sont des pistes exploratoires, non des spécifications ni des engagements. Priorité exclusive actuelle : audit et sécurisation du socle Supabase existant, puis intégration Mon KOMPTE sans régression Hop. Ne pas développer les autres applications ni la passerelle fonctionnelle à ce stade.

## Contrôle sauvegarde — 2026-12-04
Archive PostgreSQL locale créée par Cyril, format custom gzip, 891 entrées, serveur 17.12, pg_dump 19.0. Catalogue et lecture intégrale pg_restore vers /dev/null réussis selon retour utilisateur ; empreinte SHA-256 enregistrée localement. Restauration réelle non testée, compatibilité retour vers PostgreSQL 17 non démontrée. Objets Storage, secrets et configuration Edge hors couverture. Aucun changement de production. Prochaine étape : préparer migration additive hors production et sécuriser les éléments hors archive avant activation.

## Migration additive — 2026-12-04
Sur instruction de poursuivre malgré sauvegarde partielle, migration komptes_private_initial_schema appliquée avec succès. Schéma privé et table budgets, RLS activée, aucun accès client prévu. Aucun changement volontaire aux objets Hop. API et synchronisation non activées. Changelog Supabase inaccessible ; documentation RLS consultée précédemment. Sauvegarde/restauration complète toujours non validée. Ne pas supprimer le schéma s'il contient des données.

## API fermée et tests SQL — 2026-12-04
Migration komptes_closed_api appliquée. Fonctions komptes_read/write SECURITY DEFINER, search_path vide, EXECUTE refusé anon/authenticated, liste membres vide. Tests SQL avec claims simulés et sous-transactions annulées : refus non-membre, lecture initiale, création, mise à jour, conflit révision, isolation entre deux identités existantes, rejet demo. Tous réussis ; membres=0, budgets=0 après tests. Pas de test HTTP/JWT réel, ni de concurrence simultanée. Prochaine étape : validation stricte serveur, authentification frontend et activation contrôlée des droits. Source API dans branche dev/komptes-security. Sauvegarde complète et isolation origine navigateur non résolues.

## Activation contrôlée — 2026-12-04
Migration komptes_enable_member_rpc réussie. Un seul compte existant autorisé, mot de passe configuré. RPC exécutables par authenticated, contrôle membre interne obligatoire, anon interdit. Aucun budget transféré. Identité personnelle non publiée dans ce document. Auth persistante comme Hop, clé de session distincte, aucun OTP. Synchronisation automatique codée sur branche dev/komptes-security, non déployée. Tests navigateur, validation serveur approfondie et isolation même origine restent à traiter.

## Validation Mac/iPhone — 2026-12-04
Les sept étapes du scénario bidirectionnel ont été confirmées OK par Cyril. Vérification SQL indépendante : table test_budgets, révision 4, un poste Assurance TEST à 65 EUR ; table budgets réelle vide. Preview /KOMPTES/test/ avec clés locales et RPC distinctes. Correction fermeture de fiche intégrée à main/test et dev/komptes-security. Restent tests hors connexion, conflit simultané, non-régression Hop et publication finale. Ne pas supprimer le budget local ni les sessions existantes.

## Validation complémentaire — 2026-12-04
Hors connexion : six étapes confirmées par Cyril, montant distant 75 EUR, révision 5, un poste. Conflit : premier essai séquentiel (85 puis 95 dans historique), second essai message de conflit confirmé, distant 95 EUR révision 10, production vide. CAS SQL testé avec rollback. Résolution explicite ajoutée dans test/index.html (8aa606895259ed6b2754b606bb988ff00a6d64f6) et dev/index.html (4338f6178a6a116fb8a8cfe2142502581ba6d70c). Sauvegarde locale des deux versions avant choix, contrôle révision, dialogue natif provisoire. Tests de résolution sur appareils et non-régression fonctionnelle Hop restent requis. Manifest Hop relu inchangé. Aucun déploiement production autorisé à ce stade.

## Résolution et exigence UX — 2026-12-05
Résolution distante sur iPhone confirmée OK par Cyril après retrait du téléchargement automatique (main ed46f251083cf06f547388a7a506defb1d597656, dev 027f18ac5af501157067d21d117a2c102f07d442). Exigence utilisateur : à terme aucune saisie de choix ni validation manuelle de synchronisation. Prévoir réconciliation automatique des modifications compatibles, conservation des divergences, politique explicite pour conflits incompatibles sans écrasement silencieux. Dialogue numérique actuel provisoire, non accepté comme UX finale. Non-régression Hop et déploiement restent à valider.

## Fusion automatique — 2026-12-05
Module reconcile.js identique TEST/dev, blob 7d59e96256a3c75c6dd26c77e9a01eae5475b2da. Fusion à trois versions par identifiant de poste, sauvegarde locale préalable, CAS distant. Huit tests Node sur copie du mécanisme : modifications indépendantes, créations indépendantes, modifications identiques, conflit même poste, suppression contre modification, suppression indépendante, doublon identifiant, gains divergents : PASS. Intégration navigateur non testée. Risque à traiter : modification locale pendant écriture distante de fusion ; ne pas avancer la base locale avant application effective du résultat. Politique automatique des conflits incompatibles non arrêtée. Production inchangée.


## 2026-12-05 — Archives de conflits
Migrations `komptes_private_conflict_archives` et `komptes_archive_recovery` appliquées. Tables privées test_archives/prod_archives, RLS, RPC réservées aux membres, RPC production non ouvertes. Test SQL transactionnel: écriture, idempotence, liste, récupération exacte, refus non-membre; rollback, zéro archive test et zéro budget production. Frontend TEST main 01f8fe5442165148549819fde765b097803a2463; branche dev 40229a6e04c9952226c35ecbed4005f60c0233ee. Archivage distant confirmé avant remplacement automatique, version distante prioritaire en cas de divergence incompatible. Export distant disponible, restauration directe non implémentée. Tests navigateur Mac/iPhone de fusion et archivage, contrôle Hop et ouverture production restent à faire. Les archives locales antérieures ne sont pas automatiquement migrées. Ne pas fusionner la PR avant validation.


## Validation production — 2026-12-05
- Fusion PR #1 : cea662772fd840055820ea2297fc41171ccde4c1.
- Tests utilisateur validés : synchronisation bidirectionnelle automatique (polling 5 s au premier plan), conflit 150/180 avec archive distante vérifiée SQL (révision TEST 17), non-régression Hop.
- Production : RPC archives autorisées authenticated, anon interdit. Adoption explicite du budget existant avec sauvegarde locale : commit 635821f2c64697bffa3cc0c53e83370754e0e133. SQL confirme 1 budget production, révision 1, 2026-12-05 00:28:28 UTC. Utilisateur confirme synchronisation Mac/iPhone en production.
- URL canonique : https://bouchard6ril-dev.github.io/KOMPTES/ . Ne pas effacer le stockage local. Les données TEST restent isolées.
- Limites : archive exportable mais restauration directe non implémentée ; restauration intégrale sauvegarde DB non testée ; sources SQL des migrations archives à consolider. Prochaine étape roadmap : historique, cycles, provisions, échéances et notifications.
