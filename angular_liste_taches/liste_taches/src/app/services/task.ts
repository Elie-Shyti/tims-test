// src/app/services/task.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // permet de savoir si on est côté navigateur ou côté serveur (SSR)
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root' // le service est disponible dans toute l'application, une seule instance partagée
})
export class TaskService {
  private cleStockage = 'taches';      // clé utilisée pour stocker les tâches dans le localStorage
  private taches: Task[] = [];          // tableau des tâches en mémoire
  private estNavigateur: boolean;       // true si le code s'exécute dans le navigateur (et pas côté serveur)

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    // Angular peut exécuter ce service côté serveur (SSR) où localStorage n'existe pas
    // On vérifie donc la plateforme avant d'essayer d'y accéder
    this.estNavigateur = isPlatformBrowser(platformId);
    this.taches = this.charger();
  }

  // CRUD

  // Renvoie toutes les tâches actuellement stockées
  getTaches(): Task[] {
    return this.taches;
  }

  // Crée une nouvelle tâche avec un statut par défaut "à faire"
  creerTache(titre: string, description?: string): void {
    const nouvelleTache: Task = {
      id: Date.now(), // utilise le timestamp actuel comme identifiant unique simple
      titre,
      description,
      statut: 'à faire',
      dateCreation: new Date()
    };
    this.taches.push(nouvelleTache);
    this.sauvegarder();
  }

  // Modifie une tâche existante (titre, description, statut...) à partir de son id
  // Partial<Task> permet de ne fournir que les champs qu'on veut changer
  modifierTache(id: number, changements: Partial<Task>): void {
    const tache = this.taches.find(t => t.id === id);
    if (tache) {
      Object.assign(tache, changements); // fusionne les nouveaux champs dans la tâche existante
      this.sauvegarder();
    }
  }

  // Supprime une tâche à partir de son id
  supprimerTache(id: number): void {
    this.taches = this.taches.filter(t => t.id !== id);
    this.sauvegarder();
  }

  // Réorganisation (glisser-déposer)

  // Remplace l'ordre actuel des tâches par le nouvel ordre reçu (après un drag & drop)
  reordonner(tachesReordonnees: Task[]): void {
    this.taches = tachesReordonnees;
    this.sauvegarder();
  }

  // Persistance (localStorage) — seulement côté navigateur

  // Sauvegarde le tableau de tâches dans le localStorage, en JSON
  // On ne le fait que côté navigateur, sinon ça ferait planter le rendu côté serveur (SSR)
  private sauvegarder(): void {
    if (this.estNavigateur) {
      localStorage.setItem(this.cleStockage, JSON.stringify(this.taches));
    }
  }

  // Charge les tâches depuis le localStorage au démarrage du service
  // Si on est côté serveur, ou s'il n'y a rien en mémoire, on renvoie un tableau vide
  private charger(): Task[] {
    if (this.estNavigateur) {
      const data = localStorage.getItem(this.cleStockage);
      return data ? JSON.parse(data) : [];
    }
    return [];
  }
}