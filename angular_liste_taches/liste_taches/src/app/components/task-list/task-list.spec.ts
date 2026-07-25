import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskList } from './task-list';

// Fichier de test généré automatiquement par la CLI Angular pour le composant TaskList
// Il vérifie juste que le composant peut bien être créé sans planter
describe('TaskList', () => {
  let component: TaskList;              // instance du composant qu'on va tester
  let fixture: ComponentFixture<TaskList>; // "enveloppe" qui donne accès au composant + à son DOM

  // Ce bloc s'exécute avant chaque test ("it")
  // Il prépare un environnement de test isolé pour le composant
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskList], // on déclare qu'on va tester ce composant (il est standalone, donc on l'importe directement)
    }).compileComponents();

    // On crée une instance du composant dans cet environnement de test
    fixture = TestBed.createComponent(TaskList);
    component = fixture.componentInstance;

    // On attend que le composant soit stable (ex : que les appels async comme ngOnInit soient terminés)
    await fixture.whenStable();
  });

  // Test basique : vérifie simplement que le composant a bien été instancié
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});