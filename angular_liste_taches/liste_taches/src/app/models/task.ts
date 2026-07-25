export interface Task {
  id: number;
  titre: string;
  description?: string;
  statut: 'à faire' | 'en cours' | 'terminée';
  dateCreation: Date;
}

