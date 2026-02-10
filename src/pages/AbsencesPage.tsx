import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getAbsences, getEtudiants, getClasses, getMatieres, getSeances, updateAbsence } from '@/services/api';
import { Absence, Etudiant, Classe, Matiere, Seance } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function AbsencesPage() {
  const { user } = useAuth();
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [filterClasse, setFilterClasse] = useState('all');
  const [filterMatiere, setFilterMatiere] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    Promise.all([getAbsences(), getEtudiants(), getClasses(), getMatieres()]).then(([a, e, c, m]) => {
      if (user?.role === 'enseignant') {
        const mesMatIds = m.filter(mat => mat.enseignantId === user.id).map(mat => mat.id);
        setAbsences(a.filter(ab => mesMatIds.includes(ab.matiereId)));
      } else {
        setAbsences(a);
      }
      setEtudiants(e); setClasses(c); setMatieres(m);
    });
  }, [user]);

  const getEtudiant = (id: string) => etudiants.find(e => e.id === id);
  const getClasse = (id: string) => classes.find(c => c.id === id);
  const getMatiere = (id: string) => matieres.find(m => m.id === id);

  const filtered = absences.filter(a => {
    if (filterClasse !== 'all' && a.classeId !== filterClasse) return false;
    if (filterMatiere !== 'all' && a.matiereId !== filterMatiere) return false;
    if (search) {
      const etu = getEtudiant(a.etudiantId);
      if (!etu) return false;
      const fullName = `${etu.nom} ${etu.prenom}`.toLowerCase();
      if (!fullName.includes(search.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Absences</h1>

      <div className="flex flex-wrap gap-3">
        <Input placeholder="Rechercher un étudiant..." value={search} onChange={e => setSearch(e.target.value)} className="w-64" />
        <Select value={filterClasse} onValueChange={setFilterClasse}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Classe" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les classes</SelectItem>
            {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.nom}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterMatiere} onValueChange={setFilterMatiere}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Matière" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les matières</SelectItem>
            {matieres.map(m => <SelectItem key={m.id} value={m.id}>{m.nom}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Étudiant</TableHead>
            <TableHead>Classe</TableHead>
            <TableHead>Matière</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Motif</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map(a => {
            const etu = getEtudiant(a.etudiantId);
            return (
              <TableRow key={a.id}>
                <TableCell>{format(new Date(a.date), 'dd MMM yyyy', { locale: fr })}</TableCell>
                <TableCell>{etu ? `${etu.nom} ${etu.prenom}` : '-'}</TableCell>
                <TableCell>{getClasse(a.classeId)?.nom}</TableCell>
                <TableCell>{getMatiere(a.matiereId)?.nom}</TableCell>
                <TableCell>
                  <Badge variant={a.justifiee ? 'secondary' : 'destructive'}>
                    {a.justifiee ? 'Justifiée' : 'Non justifiée'}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{a.motif || '-'}</TableCell>
              </TableRow>
            );
          })}
          {filtered.length === 0 && (
            <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">Aucune absence trouvée</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
