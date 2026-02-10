export type UserRole = 'admin' | 'enseignant';

export interface User {
  id: string;
  email: string;
  nom: string;
  prenom: string;
  role: UserRole;
}

export interface Classe {
  id: string;
  nom: string;
  description?: string;
}

export interface Etudiant {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  classeId: string;
  dateNaissance?: string;
}

export interface Matiere {
  id: string;
  nom: string;
  coefficient: number;
  enseignantId: string;
  classeIds: string[];
}

export interface Seance {
  id: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  matiereId: string;
  classeId: string;
  enseignantId: string;
}

export interface Absence {
  id: string;
  etudiantId: string;
  seanceId: string;
  date: string;
  matiereId: string;
  classeId: string;
  justifiee: boolean;
  motif?: string;
  commentaire?: string;
}
