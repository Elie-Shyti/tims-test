import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // nécessaire pour ngModel
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop'; // pour le glisser-déposer
import { Task } from '../../models/task';
import { TaskService } from '../../services/task';
import { TaskForm } from '../task-form/task-form';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, TaskForm], // modules nécessaires au template
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  taches: Task[] = [];                                    // toutes les tâches, chargées depuis le service
  etats: Task['statut'][] = ['à faire', 'en cours', 'terminée']; // les 3 statuts possibles, utilisés dans les <select>
  idEnEdition: number | null = null;                       // id de la tâche actuellement en mode édition (null = aucune)
  titreEdite = '';                                         // valeur temporaire du titre pendant l'édition
  descriptionEditee = '';                                  // valeur temporaire de la description pendant l'édition
  filtreActuel: string = 'toutes';                         // statut sélectionné dans le filtre ('toutes' = pas de filtre)

  constructor(private taskService: TaskService) {}

  // Appelé automatiquement une fois le composant initialisé
  ngOnInit(): void {
    this.rafraichir();
  }

  // Recharge la liste des tâches depuis le service (localStorage)
  rafraichir(): void {
    this.taches = this.taskService.getTaches();
  }

  // Getter qui renvoie les tâches à afficher selon le filtre choisi
  // Si "toutes" est sélectionné, on renvoie tout ; sinon on filtre par statut
  get tachesFiltrees(): Task[] {
    if (this.filtreActuel === 'toutes') return this.taches;
    return this.taches.filter(t => t.statut === this.filtreActuel);
  }

  // Change le statut d'une tâche (ex : "à faire" → "en cours") via le <select>
  changerStatut(tache: Task, nouveauStatut: string): void {
    this.taskService.modifierTache(tache.id, { statut: nouveauStatut as Task['statut'] });
    this.rafraichir();
  }

  // Supprime une tâche définitivement
  supprimer(id: number): void {
    this.taskService.supprimerTache(id);
    this.rafraichir();
  }

  // --- Édition ---

  // Passe une tâche en mode édition et pré-remplit les champs avec ses valeurs actuelles
  commencerEdition(tache: Task): void {
    this.idEnEdition = tache.id;
    this.titreEdite = tache.titre;
    this.descriptionEditee = tache.description ?? ''; // si pas de description, on met une chaîne vide
  }

  // Sauvegarde les modifications faites sur une tâche et quitte le mode édition
  validerEdition(id: number): void {
    if (this.titreEdite.trim() === '') return; // on refuse un titre vide
    this.taskService.modifierTache(id, {
      titre: this.titreEdite,
      description: this.descriptionEditee
    });
    this.idEnEdition = null;
    this.rafraichir();
  }

  // Quitte le mode édition sans rien sauvegarder
  annulerEdition(): void {
    this.idEnEdition = null;
  }

  // --- Glisser-déposer ---

  // Appelé quand l'utilisateur relâche une tâche après l'avoir déplacée
  drop(event: CdkDragDrop<Task[]>): void {
    // Réorganise le tableau des tâches filtrées selon la position de départ/arrivée
    moveItemInArray(this.tachesFiltrees, event.previousIndex, event.currentIndex);
    // Sauvegarde le nouvel ordre dans le service (et donc en localStorage)
    this.taskService.reordonner(this.tachesFiltrees);
    this.rafraichir();
  }
}