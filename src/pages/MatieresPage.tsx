import { useEffect, useState } from 'react';
import { getMatieres, getClasses, getEnseignants, addMatiere, updateMatiere } from '@/services/api';
import { Matiere, Classe, User } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function MatieresPage() {
  const { toast } = useToast();
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [enseignants, setEnseignants] = useState<User[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Matiere | null>(null);
  const [form, setForm] = useState({ nom: '', coefficient: 1, enseignantId: '', classeIds: [] as string[] });

  const reload = () => Promise.all([getMatieres(), getClasses(), getEnseignants()]).then(([m, c, e]) => {
    setMatieres(m); setClasses(c); setEnseignants(e);
  });
  useEffect(() => { reload(); }, []);

  const openAdd = () => { setEditing(null); setForm({ nom: '', coefficient: 1, enseignantId: '', classeIds: [] }); setDialogOpen(true); };
  const openEdit = (m: Matiere) => { setEditing(m); setForm({ nom: m.nom, coefficient: m.coefficient, enseignantId: m.enseignantId, classeIds: [...m.classeIds] }); setDialogOpen(true); };

  const toggleClasse = (id: string) => {
    setForm(prev => ({
      ...prev,
      classeIds: prev.classeIds.includes(id) ? prev.classeIds.filter(c => c !== id) : [...prev.classeIds, id]
    }));
  };

  const handleSave = async () => {
    if (!form.nom || !form.enseignantId) { toast({ title: 'Erreur', description: 'Remplissez les champs obligatoires', variant: 'destructive' }); return; }
    if (editing) await updateMatiere(editing.id, form);
    else await addMatiere(form);
    toast({ title: 'Succès' });
    setDialogOpen(false);
    reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Matières</h1>
        <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Ajouter</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Matière</TableHead><TableHead>Coefficient</TableHead><TableHead>Enseignant</TableHead><TableHead>Classes</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {matieres.map(m => (
            <TableRow key={m.id}>
              <TableCell className="font-medium">{m.nom}</TableCell>
              <TableCell>{m.coefficient}</TableCell>
              <TableCell>{enseignants.find(e => e.id === m.enseignantId)?.nom || '-'}</TableCell>
              <TableCell className="space-x-1">
                {m.classeIds.map(cid => <Badge key={cid} variant="secondary" className="text-xs">{classes.find(c => c.id === cid)?.nom}</Badge>)}
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" onClick={() => openEdit(m)}><Pencil className="h-4 w-4" /></Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Modifier' : 'Ajouter'} une matière</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Nom*</Label><Input value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} /></div>
            <div className="space-y-2"><Label>Coefficient</Label><Input type="number" min={1} value={form.coefficient} onChange={e => setForm({...form, coefficient: Number(e.target.value)})} /></div>
            <div className="space-y-2">
              <Label>Enseignant*</Label>
              <Select value={form.enseignantId} onValueChange={v => setForm({...form, enseignantId: v})}>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{enseignants.map(e => <SelectItem key={e.id} value={e.id}>{e.nom} {e.prenom}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Classes</Label>
              <div className="flex flex-wrap gap-2">
                {classes.map(c => (
                  <Badge key={c.id} variant={form.classeIds.includes(c.id) ? 'default' : 'outline'}
                    className="cursor-pointer" onClick={() => toggleClasse(c.id)}>{c.nom}</Badge>
                ))}
              </div>
            </div>
            <Button onClick={handleSave} className="w-full">{editing ? 'Modifier' : 'Ajouter'}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
