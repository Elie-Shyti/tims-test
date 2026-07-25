import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskForm } from './task-form';

// Fichier de test généré automatiquement par la CLI pour le composant TaskForm
// Vérifie juste que le composant peut être créé sans erreur
describe('TaskForm', () => {
  let component: TaskForm;               // instance du composant testé
  let fixture: ComponentFixture<TaskForm>; // enveloppe donnant accès au composant et à son DOM

  // Prépare un environnement de test isolé avant chaque test
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskForm], // TaskForm est standalone, donc on l'importe directement (pas besoin de module séparé)
    }).compileComponents();

    // Crée une instance du composant dans cet environnement de test
    fixture = TestBed.createComponent(TaskForm);
    component = fixture.componentInstance;

    // Attend que le composant soit stable avant de lancer les tests
    await fixture.whenStable();
  });

  // Test basique : vérifie que le composant a bien été créé
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});