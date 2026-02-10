import { useEffect, useState } from 'react';
import { getAbsences, getEtudiants, getClasses, getMatieres, updateAbsence } from '@/services/api';
import { Absence, Etudiant, Classe, Matiere } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function JustificationsPage() {
  const { toast } = useToast();
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<Absence | null>(null);
  const [motif, setMotif] = useState('');
  const [commentaire, setCommentaire] = useState('');
  const [filterStatus, setFilterStatus] = useState('non_justifiee');

  const reload = () => Promise.all([getAbsences(), getEtudiants(), getClasses(), getMatieres()]).then(([a, e, c, m]) => {
    setAbsences(a); setEtudiants(e); setClasses(c); setMatieres(m);
  });
  useEffect(() => { reload(); }, []);

  const openJustify = (a: Absence) => { setSelected(a); setMotif(a.motif || ''); setCommentaire(a.commentaire || ''); setDialogOpen(true); };

  const handleJustify = async () => {
    if (!selected || !motif) { toast({ title: 'Erreur', description: 'Le motif est requis', variant: 'destructive' }); return; }
    await updateAbsence(selected.id, { justifiee: true, motif, commentaire });
    toast({ title: 'Absence justifiée' });
    setDialogOpen(false);
    reload();
  };

  const filtered = absences.filter(a => filterStatus === 'all' ? true : filterStatus === 'justifiee' ? a.justifiee : !a.justifiee);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Justification des absences</h1>

      <Select value={filterStatus} onValueChange={setFilterStatus}>
        <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Toutes</SelectItem>
          <SelectItem value="non_justifiee">Non justifiées</SelectItem>
          <SelectItem value="justifiee">Justifiées</SelectItem>
        </SelectContent>
      </Select>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead><TableHead>Étudiant</TableHead><TableHead>Classe</TableHead><TableHead>Matière</TableHead><TableHead>Statut</TableHead><TableHead>Motif</TableHead><TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map(a => {
            const etu = etudiants.find(e => e.id === a.etudiantId);
            return (
              <TableRow key={a.id}>
                <TableCell>{format(new Date(a.date), 'dd/MM/yyyy')}</TableCell>
                <TableCell>{etu ? `${etu.nom} ${etu.prenom}` : '-'}</TableCell>
                <TableCell>{classes.find(c => c.id === a.classeId)?.nom}</TableCell>
                <TableCell>{matieres.find(m => m.id === a.matiereId)?.nom}</TableCell>
                <TableCell><Badge variant={a.justifiee ? 'secondary' : 'destructive'}>{a.justifiee ? 'Justifiée' : 'Non justifiée'}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground">{a.motif || '-'}</TableCell>
                <TableCell className="text-right">
                  {!a.justifiee && <Button size="sm" variant="outline" onClick={() => openJustify(a)}><Check className="mr-1 h-3 w-3" /> Justifier</Button>}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Justifier l'absence</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Motif*</Label><Input value={motif} onChange={e => setMotif(e.target.value)} placeholder="Ex: Maladie, raison familiale..." /></div>
            <div className="space-y-2"><Label>Commentaire</Label><Textarea value={commentaire} onChange={e => setCommentaire(e.target.value)} placeholder="Détails supplémentaires..." /></div>
            <Button onClick={handleJustify} className="w-full">Confirmer la justification</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
