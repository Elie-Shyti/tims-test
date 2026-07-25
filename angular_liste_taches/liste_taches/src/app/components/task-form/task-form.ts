import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms'; // nécessaire pour utiliser ngModel dans le template
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm {
  titre = '';       // valeur liée à l'input "titre" du formulaire
  description = ''; // valeur liée à l'input "description" du formulaire

  // Événement émis vers le composant parent (TaskList) quand une tâche est créée
  // Le parent écoute cet événement pour rafraîchir sa liste de tâches
  @Output() tacheCreee = new EventEmitter<void>();

  constructor(private taskService: TaskService) {}

  // Appelé quand l'utilisateur soumet le formulaire
  onSubmit(): void {
    if (this.titre.trim() === '') return; // on ignore la soumission si le titre est vide

    // Demande au service de créer la tâche avec les valeurs saisies
    this.taskService.creerTache(this.titre, this.description);

    // Réinitialise les champs du formulaire une fois la tâche créée
    this.titre = '';
    this.description = '';

    // Prévient le composant parent qu'une nouvelle tâche a été ajoutée
    this.tacheCreee.emit();
  }
}