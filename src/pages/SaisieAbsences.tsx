import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getEtudiants, getClasses, getMatieres, addAbsences } from '@/services/api';
import { Etudiant, Classe, Matiere } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

export default function SaisieAbsences() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [selectedClasse, setSelectedClasse] = useState('');
  const [selectedMatiere, setSelectedMatiere] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [heureDebut, setHeureDebut] = useState('08:00');
  const [heureFin, setHeureFin] = useState('10:00');
  const [absentsIds, setAbsentsIds] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([getEtudiants(), getClasses(), getMatieres()]).then(([e, c, m]) => {
      setEtudiants(e);
      setClasses(c);
      if (user?.role === 'enseignant') {
        setMatieres(m.filter(mat => mat.enseignantId === user.id));
      } else {
        setMatieres(m);
      }
    });
  }, [user]);

  const filteredEtudiants = selectedClasse ? etudiants.filter(e => e.classeId === selectedClasse) : [];
  const filteredMatieres = selectedClasse ? matieres.filter(m => m.classeIds.includes(selectedClasse)) : matieres;

  const toggleAbsent = (id: string) => {
    setAbsentsIds(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSubmit = async () => {
    if (!selectedClasse || !selectedMatiere || !date) {
      toast({ title: 'Erreur', description: 'Veuillez remplir tous les champs', variant: 'destructive' });
      return;
    }
    if (absentsIds.size === 0) {
      toast({ title: 'Info', description: 'Aucun absent sélectionné' });
      return;
    }
    setSaving(true);
    try {
      await addAbsences(
        Array.from(absentsIds).map(etudiantId => ({
          etudiantId,
          seanceId: `s${Date.now()}`,
          date,
          matiereId: selectedMatiere,
          classeId: selectedClasse,
          justifiee: false,
        }))
      );
      toast({ title: 'Succès', description: `${absentsIds.size} absence(s) enregistrée(s)` });
      setAbsentsIds(new Set());
    } finally { setSaving(false); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Saisie des absences</h1>

      <Card>
        <CardHeader><CardTitle className="text-base">Informations de la séance</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label>Date</Label>
            <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Classe</Label>
            <Select value={selectedClasse} onValueChange={v => { setSelectedClasse(v); setAbsentsIds(new Set()); setSelectedMatiere(''); }}>
              <SelectTrigger><SelectValue placeholder="Choisir une classe" /></SelectTrigger>
              <SelectContent>{classes.map(c => <SelectItem key={c.id} value={c.id}>{c.nom}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Matière</Label>
            <Select value={selectedMatiere} onValueChange={setSelectedMatiere}>
              <SelectTrigger><SelectValue placeholder="Choisir une matière" /></SelectTrigger>
              <SelectContent>{filteredMatieres.map(m => <SelectItem key={m.id} value={m.id}>{m.nom}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <Label>Début</Label>
              <Input type="time" value={heureDebut} onChange={e => setHeureDebut(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Fin</Label>
              <Input type="time" value={heureFin} onChange={e => setHeureFin(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedClasse && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Liste des étudiants — {absentsIds.size} absent(s)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredEtudiants.map(etu => (
                <label key={etu.id} className="flex items-center gap-3 rounded-md border p-3 cursor-pointer hover:bg-accent/50 transition-colors">
                  <Checkbox checked={absentsIds.has(etu.id)} onCheckedChange={() => toggleAbsent(etu.id)} />
                  <span className="font-medium">{etu.nom} {etu.prenom}</span>
                  <span className="text-sm text-muted-foreground ml-auto">{etu.email}</span>
                </label>
              ))}
              {filteredEtudiants.length === 0 && <p className="text-muted-foreground text-sm">Aucun étudiant dans cette classe</p>}
            </div>
            <Button className="mt-4" onClick={handleSubmit} disabled={saving}>
              {saving ? 'Enregistrement...' : 'Enregistrer les absences'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
