/**
 * Service API abstrait — remplacez les appels mock par de vrais fetch() vers votre API PHP.
 * Exemple : au lieu de retourner mockEtudiants, faites :
 *   const res = await fetch('http://votre-api.com/api/etudiants');
 *   return res.json();
 */

import { User, Classe, Etudiant, Matiere, Seance, Absence } from '@/types';
import { mockUsers, mockClasses, mockEtudiants, mockMatieres, mockSeances, mockAbsences } from '@/mock/data';

// Clone mutable pour simuler la persistence
let classes = [...mockClasses];
let etudiants = [...mockEtudiants];
let matieres = [...mockMatieres];
let seances = [...mockSeances];
let absences = [...mockAbsences];

const delay = (ms = 200) => new Promise(r => setTimeout(r, ms));

// ===== AUTH =====
export async function login(email: string, password: string): Promise<User | null> {
  await delay();
  // Mot de passe de démo : "password"
  if (password !== 'password') return null;
  return mockUsers.find(u => u.email === email) || null;
}

// ===== CLASSES =====
export async function getClasses(): Promise<Classe[]> {
  await delay();
  return [...classes];
}

export async function addClass(classe: Omit<Classe, 'id'>): Promise<Classe> {
  await delay();
  const newClasse = { ...classe, id: `c${Date.now()}` };
  classes.push(newClasse);
  return newClasse;
}

export async function updateClass(id: string, data: Partial<Classe>): Promise<Classe> {
  await delay();
  const idx = classes.findIndex(c => c.id === id);
  classes[idx] = { ...classes[idx], ...data };
  return classes[idx];
}

export async function deleteClass(id: string): Promise<void> {
  await delay();
  classes = classes.filter(c => c.id !== id);
}

// ===== ÉTUDIANTS =====
export async function getEtudiants(): Promise<Etudiant[]> {
  await delay();
  return [...etudiants];
}

export async function addEtudiant(etudiant: Omit<Etudiant, 'id'>): Promise<Etudiant> {
  await delay();
  const newEtudiant = { ...etudiant, id: `e${Date.now()}` };
  etudiants.push(newEtudiant);
  return newEtudiant;
}

export async function updateEtudiant(id: string, data: Partial<Etudiant>): Promise<Etudiant> {
  await delay();
  const idx = etudiants.findIndex(e => e.id === id);
  etudiants[idx] = { ...etudiants[idx], ...data };
  return etudiants[idx];
}

export async function deleteEtudiant(id: string): Promise<void> {
  await delay();
  etudiants = etudiants.filter(e => e.id !== id);
}

// ===== MATIÈRES =====
export async function getMatieres(): Promise<Matiere[]> {
  await delay();
  return [...matieres];
}

export async function addMatiere(matiere: Omit<Matiere, 'id'>): Promise<Matiere> {
  await delay();
  const newMatiere = { ...matiere, id: `m${Date.now()}` };
  matieres.push(newMatiere);
  return newMatiere;
}

export async function updateMatiere(id: string, data: Partial<Matiere>): Promise<Matiere> {
  await delay();
  const idx = matieres.findIndex(m => m.id === id);
  matieres[idx] = { ...matieres[idx], ...data };
  return matieres[idx];
}

// ===== SÉANCES =====
export async function getSeances(): Promise<Seance[]> {
  await delay();
  return [...seances];
}

export async function addSeance(seance: Omit<Seance, 'id'>): Promise<Seance> {
  await delay();
  const newSeance = { ...seance, id: `s${Date.now()}` };
  seances.push(newSeance);
  return newSeance;
}

// ===== ABSENCES =====
export async function getAbsences(): Promise<Absence[]> {
  await delay();
  return [...absences];
}

export async function addAbsences(newAbsences: Omit<Absence, 'id'>[]): Promise<Absence[]> {
  await delay();
  const created = newAbsences.map((a, i) => ({ ...a, id: `a${Date.now()}${i}` }));
  absences.push(...created);
  return created;
}

export async function updateAbsence(id: string, data: Partial<Absence>): Promise<Absence> {
  await delay();
  const idx = absences.findIndex(a => a.id === id);
  absences[idx] = { ...absences[idx], ...data };
  return absences[idx];
}

export async function deleteAbsence(id: string): Promise<void> {
  await delay();
  absences = absences.filter(a => a.id !== id);
}

// ===== ENSEIGNANTS (lecture) =====
export async function getEnseignants(): Promise<User[]> {
  await delay();
  return mockUsers.filter(u => u.role === 'enseignant');
}
