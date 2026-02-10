import { useEffect, useState } from 'react';
import { getClasses, addClass, updateClass, deleteClass, getEtudiants } from '@/services/api';
import { Classe, Etudiant } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function ClassesPage() {
  const { toast } = useToast();
  const [classes, setClasses] = useState<Classe[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Classe | null>(null);
  const [form, setForm] = useState({ nom: '', description: '' });

  const reload = () => Promise.all([getClasses(), getEtudiants()]).then(([c, e]) => { setClasses(c); setEtudiants(e); });
  useEffect(() => { reload(); }, []);

  const openAdd = () => { setEditing(null); setForm({ nom: '', description: '' }); setDialogOpen(true); };
  const openEdit = (c: Classe) => { setEditing(c); setForm({ nom: c.nom, description: c.description || '' }); setDialogOpen(true); };

  const handleSave = async () => {
    if (!form.nom) { toast({ title: 'Erreur', description: 'Le nom est requis', variant: 'destructive' }); return; }
    if (editing) await updateClass(editing.id, form);
    else await addClass(form);
    toast({ title: 'Succès' });
    setDialogOpen(false);
    reload();
  };

  const handleDelete = async (id: string) => {
    await deleteClass(id);
    toast({ title: 'Supprimé' });
    reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Classes / Groupes</h1>
        <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Ajouter</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead><TableHead>Description</TableHead><TableHead>Étudiants</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {classes.map(c => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">{c.nom}</TableCell>
              <TableCell className="text-muted-foreground">{c.description || '-'}</TableCell>
              <TableCell>{etudiants.filter(e => e.classeId === c.id).length}</TableCell>
              <TableCell className="text-right space-x-1">
                <Button variant="ghost" size="icon" onClick={() => openEdit(c)}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(c.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Modifier' : 'Ajouter'} une classe</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Nom*</Label><Input value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} /></div>
            <div className="space-y-2"><Label>Description</Label><Input value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
            <Button onClick={handleSave} className="w-full">{editing ? 'Modifier' : 'Ajouter'}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
