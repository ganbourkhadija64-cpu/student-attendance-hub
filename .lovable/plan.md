

# Système de Gestion des Absences des Étudiants

Application React complète avec données fictives, prête à être connectée à votre API PHP/MySQL.

## 🔐 Authentification (maquette)
- Page de connexion avec email/mot de passe
- Deux rôles : **Administrateur** et **Enseignant**
- Redirection selon le rôle après connexion
- Données d'authentification simulées (comptes de démonstration)

## 📊 Tableau de bord Admin
- Vue globale : nombre total d'absences, taux d'absentéisme, nombre d'étudiants
- Graphiques de tendance des absences (par semaine/mois)
- Top des étudiants les plus absents
- Répartition des absences par classe/groupe

## 📊 Tableau de bord Enseignant
- Vue des absences pour ses propres cours
- Statistiques de ses classes
- Accès rapide à la saisie des absences

## ✏️ Saisie des absences par séance
- L'enseignant sélectionne : date, classe/groupe, matière, horaire
- Liste des étudiants de la classe avec cases à cocher pour marquer les absents
- Validation et confirmation de la saisie
- Possibilité de modifier une séance déjà enregistrée

## 👥 Gestion des étudiants
- Liste des étudiants avec recherche et filtrage par classe
- Fiche étudiant avec historique complet des absences
- Ajout, modification et suppression d'étudiants (CRUD)

## 📋 Gestion des classes/groupes
- Liste des classes (Groupe A, B, C, etc.)
- Ajout et modification des classes
- Association étudiants-classes

## 📚 Gestion des matières
- Liste des matières enseignées
- Association enseignant-matière-classe

## 📝 Justification des absences
- L'admin peut marquer une absence comme justifiée
- Ajout d'un motif et d'un commentaire
- Indicateur visuel (justifiée/non justifiée) dans les listes

## 📤 Export des données
- Export en PDF des rapports d'absences par étudiant ou par classe
- Export en Excel (CSV) des données brutes
- Filtrage par période, classe ou étudiant avant export

## 🏗️ Architecture technique
- Données fictives centralisées dans un dossier `mock/` pour faciliter le remplacement futur par votre API PHP
- Service API abstrait : toutes les fonctions d'appel dans un fichier `services/api.ts` que vous remplacerez par de vrais appels HTTP vers votre backend PHP
- Interface responsive (desktop et tablette)
- Navigation latérale avec sidebar

