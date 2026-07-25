# Partie 2 — Application de liste de tâches (Angular)

Application de gestion de tâches réalisée avec Angular. Une tâche possède 3 états (à faire, en cours, terminée), peut être créée, modifiée, supprimée, et la liste est conservée après rafraîchissement grâce au `localStorage`.

## Prérequis

- [Node.js](https://nodejs.org) (version LTS recommandée)
- Angular CLI

Vérifier l'installation :
```bash
node -v
npm -v
```

Installer Angular CLI si besoin :
```bash
npm install -g @angular/cli
```

## Installation

Depuis la racine du projet :

```bash
npm install
```

Cette commande installe toutes les dépendances (dont `@angular/cdk` pour le glisser-déposer).

## Lancer le projet

```bash
ng serve
```

Puis ouvrir un navigateur à l'adresse :
```
http://localhost:4200
```

Le serveur recharge automatiquement la page à chaque modification du code (hot reload).

### Ouvrir directement dans le navigateur

```bash
ng serve --open
```

## Fonctionnalités

- Créer, modifier, supprimer une tâche
- Changer le statut d'une tâche (à faire / en cours / terminée)
- Filtrer les tâches par statut
- Réorganiser les tâches par glisser-déposer
- Persistance des données dans le navigateur (localStorage)

## Mon expérience sur ce projet

J'avais déjà fait un peu d'Angular avant ce projet, sans plus. En travaillant dessus, j'ai retrouvé des similitudes avec des frameworks back-end sur lesquels j'ai déjà fait des projets, comme Laravel ou Symfony (l'organisation en composants/services, l'injection de dépendances, la séparation logique/affichage rappellent par exemple l'architecture MVC).

Je me suis aidé de l'IA pendant la réalisation de ce projet, notamment pour comprendre certaines erreurs de compilation et pour structurer le code.

## Structure du projet

```
src/app/
├── components/
│   ├── task-form/     → formulaire de création de tâche
│   └── task-list/     → affichage, édition, filtrage, glisser-déposer
├── models/
│   └── task.ts        → interface Task
├── services/
│   └── task.ts        → logique CRUD + persistance localStorage
├── app.ts
└── app.html
```
