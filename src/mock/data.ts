import { User, Classe, Etudiant, Matiere, Seance, Absence } from '@/types';

export const mockUsers: User[] = [
  { id: 'u1', email: 'admin@school.com', nom: 'Dupont', prenom: 'Jean', role: 'admin' },
  { id: 'u2', email: 'prof1@school.com', nom: 'Martin', prenom: 'Sophie', role: 'enseignant' },
  { id: 'u3', email: 'prof2@school.com', nom: 'Bernard', prenom: 'Pierre', role: 'enseignant' },
];

export const mockClasses: Classe[] = [
  { id: 'c1', nom: 'Groupe A', description: 'Informatique - 1ère année' },
  { id: 'c2', nom: 'Groupe B', description: 'Informatique - 1ère année' },
  { id: 'c3', nom: 'Groupe C', description: 'Informatique - 2ème année' },
  { id: 'c4', nom: 'Groupe D', description: 'Informatique - 2ème année' },
];

export const mockEtudiants: Etudiant[] = [
  { id: 'e1', nom: 'Benali', prenom: 'Ahmed', email: 'ahmed.b@etu.com', classeId: 'c1', dateNaissance: '2003-05-12' },
  { id: 'e2', nom: 'Cherif', prenom: 'Amina', email: 'amina.c@etu.com', classeId: 'c1', dateNaissance: '2004-01-20' },
  { id: 'e3', nom: 'Djamel', prenom: 'Karim', email: 'karim.d@etu.com', classeId: 'c1', dateNaissance: '2003-09-15' },
  { id: 'e4', nom: 'El Fassi', prenom: 'Nadia', email: 'nadia.e@etu.com', classeId: 'c2', dateNaissance: '2003-11-03' },
  { id: 'e5', nom: 'Farid', prenom: 'Youssef', email: 'youssef.f@etu.com', classeId: 'c2', dateNaissance: '2004-03-22' },
  { id: 'e6', nom: 'Ghali', prenom: 'Fatima', email: 'fatima.g@etu.com', classeId: 'c2', dateNaissance: '2003-07-08' },
  { id: 'e7', nom: 'Hadj', prenom: 'Omar', email: 'omar.h@etu.com', classeId: 'c3', dateNaissance: '2002-12-30' },
  { id: 'e8', nom: 'Ibrahim', prenom: 'Sara', email: 'sara.i@etu.com', classeId: 'c3', dateNaissance: '2003-02-14' },
  { id: 'e9', nom: 'Khelif', prenom: 'Mehdi', email: 'mehdi.k@etu.com', classeId: 'c4', dateNaissance: '2002-06-18' },
  { id: 'e10', nom: 'Laroui', prenom: 'Lina', email: 'lina.l@etu.com', classeId: 'c4', dateNaissance: '2003-04-25' },
  { id: 'e11', nom: 'Mansouri', prenom: 'Amine', email: 'amine.m@etu.com', classeId: 'c1', dateNaissance: '2003-08-11' },
  { id: 'e12', nom: 'Nasri', prenom: 'Hiba', email: 'hiba.n@etu.com', classeId: 'c3', dateNaissance: '2002-10-05' },
];

export const mockMatieres: Matiere[] = [
  { id: 'm1', nom: 'Algorithmique', coefficient: 3, enseignantId: 'u2', classeIds: ['c1', 'c2'] },
  { id: 'm2', nom: 'Base de données', coefficient: 2, enseignantId: 'u2', classeIds: ['c3', 'c4'] },
  { id: 'm3', nom: 'Réseaux', coefficient: 2, enseignantId: 'u3', classeIds: ['c1', 'c2'] },
  { id: 'm4', nom: 'Systèmes d\'exploitation', coefficient: 2, enseignantId: 'u3', classeIds: ['c3', 'c4'] },
  { id: 'm5', nom: 'Programmation Web', coefficient: 3, enseignantId: 'u2', classeIds: ['c1', 'c3'] },
];

export const mockSeances: Seance[] = [
  { id: 's1', date: '2026-02-03', heureDebut: '08:00', heureFin: '10:00', matiereId: 'm1', classeId: 'c1', enseignantId: 'u2' },
  { id: 's2', date: '2026-02-03', heureDebut: '10:00', heureFin: '12:00', matiereId: 'm3', classeId: 'c1', enseignantId: 'u3' },
  { id: 's3', date: '2026-02-04', heureDebut: '08:00', heureFin: '10:00', matiereId: 'm1', classeId: 'c2', enseignantId: 'u2' },
  { id: 's4', date: '2026-02-04', heureDebut: '14:00', heureFin: '16:00', matiereId: 'm2', classeId: 'c3', enseignantId: 'u2' },
  { id: 's5', date: '2026-02-05', heureDebut: '08:00', heureFin: '10:00', matiereId: 'm4', classeId: 'c3', enseignantId: 'u3' },
  { id: 's6', date: '2026-02-05', heureDebut: '10:00', heureFin: '12:00', matiereId: 'm5', classeId: 'c1', enseignantId: 'u2' },
  { id: 's7', date: '2026-02-06', heureDebut: '08:00', heureFin: '10:00', matiereId: 'm3', classeId: 'c2', enseignantId: 'u3' },
  { id: 's8', date: '2026-02-06', heureDebut: '14:00', heureFin: '16:00', matiereId: 'm5', classeId: 'c3', enseignantId: 'u2' },
  { id: 's9', date: '2026-02-07', heureDebut: '08:00', heureFin: '10:00', matiereId: 'm4', classeId: 'c4', enseignantId: 'u3' },
  { id: 's10', date: '2026-02-07', heureDebut: '10:00', heureFin: '12:00', matiereId: 'm2', classeId: 'c4', enseignantId: 'u2' },
];

export const mockAbsences: Absence[] = [
  { id: 'a1', etudiantId: 'e1', seanceId: 's1', date: '2026-02-03', matiereId: 'm1', classeId: 'c1', justifiee: false },
  { id: 'a2', etudiantId: 'e3', seanceId: 's1', date: '2026-02-03', matiereId: 'm1', classeId: 'c1', justifiee: true, motif: 'Maladie', commentaire: 'Certificat médical fourni' },
  { id: 'a3', etudiantId: 'e2', seanceId: 's2', date: '2026-02-03', matiereId: 'm3', classeId: 'c1', justifiee: false },
  { id: 'a4', etudiantId: 'e4', seanceId: 's3', date: '2026-02-04', matiereId: 'm1', classeId: 'c2', justifiee: false },
  { id: 'a5', etudiantId: 'e5', seanceId: 's3', date: '2026-02-04', matiereId: 'm1', classeId: 'c2', justifiee: true, motif: 'Raison familiale' },
  { id: 'a6', etudiantId: 'e7', seanceId: 's4', date: '2026-02-04', matiereId: 'm2', classeId: 'c3', justifiee: false },
  { id: 'a7', etudiantId: 'e1', seanceId: 's6', date: '2026-02-05', matiereId: 'm5', classeId: 'c1', justifiee: false },
  { id: 'a8', etudiantId: 'e11', seanceId: 's6', date: '2026-02-05', matiereId: 'm5', classeId: 'c1', justifiee: false },
  { id: 'a9', etudiantId: 'e9', seanceId: 's9', date: '2026-02-07', matiereId: 'm4', classeId: 'c4', justifiee: true, motif: 'Convocation administrative' },
  { id: 'a10', etudiantId: 'e1', seanceId: 's2', date: '2026-02-03', matiereId: 'm3', classeId: 'c1', justifiee: false },
  { id: 'a11', etudiantId: 'e7', seanceId: 's5', date: '2026-02-05', matiereId: 'm4', classeId: 'c3', justifiee: false },
  { id: 'a12', etudiantId: 'e12', seanceId: 's4', date: '2026-02-04', matiereId: 'm2', classeId: 'c3', justifiee: false },
  { id: 'a13', etudiantId: 'e8', seanceId: 's5', date: '2026-02-05', matiereId: 'm4', classeId: 'c3', justifiee: true, motif: 'Maladie' },
  { id: 'a14', etudiantId: 'e10', seanceId: 's10', date: '2026-02-07', matiereId: 'm2', classeId: 'c4', justifiee: false },
];
