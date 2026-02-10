import { useEffect, useState } from 'react';
import { getEtudiants, getClasses, addEtudiant, updateEtudiant, deleteEtudiant, getAbsences } from '@/services/api';
import { Etudiant, Classe, Absence } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function EtudiantsPage() {
  const { toast } = useToast();
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [filterClasse, setFilterClasse] = useState('all');
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Etudiant | null>(null);
  const [sheetEtu, setSheetEtu] = useState<Etudiant | null>(null);
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', classeId: '', dateNaissance: '' });

  const reload = () => Promise.all([getEtudiants(), getClasses(), getAbsences()]).then(([e, c, a]) => {
    setEtudiants(e); setClasses(c); setAbsences(a);
  });

  useEffect(() => { reload(); }, []);

  const openAdd = () => { setEditing(null); setForm({ nom: '', prenom: '', email: '', classeId: '', dateNaissance: '' }); setDialogOpen(true); };
  const openEdit = (e: Etudiant) => { setEditing(e); setForm({ nom: e.nom, prenom: e.prenom, email: e.email, classeId: e.classeId, dateNaissance: e.dateNaissance || '' }); setDialogOpen(true); };

  const handleSave = async () => {
    if (!form.nom || !form.prenom || !form.classeId) { toast({ title: 'Erreur', description: 'Remplissez les champs obligatoires', variant: 'destructive' }); return; }
    if (editing) await updateEtudiant(editing.id, form);
    else await addEtudiant(form);
    toast({ title: 'Succès', description: editing ? 'Étudiant modifié' : 'Étudiant ajouté' });
    setDialogOpen(false);
    reload();
  };

  const handleDelete = async (id: string) => {
    await deleteEtudiant(id);
    toast({ title: 'Supprimé' });
    reload();
  };

  const filtered = etudiants.filter(e => {
    if (filterClasse !== 'all' && e.classeId !== filterClasse) return false;
    if (search && !`${e.nom} ${e.prenom}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const etuAbsences = sheetEtu ? absences.filter(a => a.etudiantId === sheetEtu.id) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Étudiants</h1>
        <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Ajouter</Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <Input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} className="w-64" />
        <Select value={filterClasse} onValueChange={setFilterClasse}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Classe" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes</SelectItem>
            {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.nom}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead><TableHead>Prénom</TableHead><TableHead>Classe</TableHead><TableHead>Email</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map(e => (
            <TableRow key={e.id}>
              <TableCell className="font-medium">{e.nom}</TableCell>
              <TableCell>{e.prenom}</TableCell>
              <TableCell>{classes.find(c => c.id === e.classeId)?.nom}</TableCell>
              <TableCell className="text-muted-foreground">{e.email}</TableCell>
              <TableCell className="text-right space-x-1">
                <Button variant="ghost" size="icon" onClick={() => setSheetEtu(e)}><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => openEdit(e)}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(e.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Dialog ajout/modification */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing ? 'Modifier' : 'Ajouter'} un étudiant</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Nom*</Label><Input value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} /></div>
              <div className="space-y-2"><Label>Prénom*</Label><Input value={form.prenom} onChange={e => setForm({...form, prenom: e.target.value})} /></div>
            </div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
            <div className="space-y-2">
              <Label>Classe*</Label>
              <Select value={form.classeId} onValueChange={v => setForm({...form, classeId: v})}>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>{classes.map(c => <SelectItem key={c.id} value={c.id}>{c.nom}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Date de naissance</Label><Input type="date" value={form.dateNaissance} onChange={e => setForm({...form, dateNaissance: e.target.value})} /></div>
            <Button onClick={handleSave} className="w-full">{editing ? 'Modifier' : 'Ajouter'}</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sheet fiche étudiant */}
      <Sheet open={!!sheetEtu} onOpenChange={open => !open && setSheetEtu(null)}>
        <SheetContent>
          <SheetHeader><SheetTitle>{sheetEtu?.nom} {sheetEtu?.prenom}</SheetTitle></SheetHeader>
          <div className="mt-4 space-y-4">
            <div className="text-sm space-y-1">
              <p><strong>Classe :</strong> {classes.find(c => c.id === sheetEtu?.classeId)?.nom}</p>
              <p><strong>Email :</strong> {sheetEtu?.email}</p>
              {sheetEtu?.dateNaissance && <p><strong>Né(e) le :</strong> {format(new Date(sheetEtu.dateNaissance), 'dd MMM yyyy', { locale: fr })}</p>}
            </div>
            <div>
              <h3 className="font-medium mb-2">Historique des absences ({etuAbsences.length})</h3>
              {etuAbsences.length === 0 ? <p className="text-sm text-muted-foreground">Aucune absence</p> : (
                <div className="space-y-2">
                  {etuAbsences.map(a => (
                    <div key={a.id} className="flex items-center justify-between rounded border p-2 text-sm">
                      <span>{format(new Date(a.date), 'dd/MM/yyyy')}</span>
                      <Badge variant={a.justifiee ? 'secondary' : 'destructive'} className="text-xs">
                        {a.justifiee ? 'Justifiée' : 'Non justifiée'}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
