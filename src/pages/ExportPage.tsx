import { useEffect, useState } from 'react';
import { getAbsences, getEtudiants, getClasses, getMatieres } from '@/services/api';
import { Absence, Etudiant, Classe, Matiere } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';

export default function ExportPage() {
  const { toast } = useToast();
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [filterClasse, setFilterClasse] = useState('all');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');

  useEffect(() => {
    Promise.all([getAbsences(), getEtudiants(), getClasses(), getMatieres()]).then(([a, e, c, m]) => {
      setAbsences(a); setEtudiants(e); setClasses(c); setMatieres(m);
    });
  }, []);

  const filtered = absences.filter(a => {
    if (filterClasse !== 'all' && a.classeId !== filterClasse) return false;
    if (dateDebut && a.date < dateDebut) return false;
    if (dateFin && a.date > dateFin) return false;
    return true;
  });

  const exportCSV = () => {
    const header = 'Date,Étudiant,Classe,Matière,Justifiée,Motif\n';
    const rows = filtered.map(a => {
      const etu = etudiants.find(e => e.id === a.etudiantId);
      return `${a.date},"${etu?.nom} ${etu?.prenom}","${classes.find(c => c.id === a.classeId)?.nom}","${matieres.find(m => m.id === a.matiereId)?.nom}",${a.justifiee ? 'Oui' : 'Non'},"${a.motif || ''}"`;
    }).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `absences_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Export CSV téléchargé' });
  };

  const exportPDF = () => {
    // Génère un rapport texte simple en PDF via print
    const content = filtered.map(a => {
      const etu = etudiants.find(e => e.id === a.etudiantId);
      return `${a.date} | ${etu?.nom} ${etu?.prenom} | ${classes.find(c => c.id === a.classeId)?.nom} | ${matieres.find(m => m.id === a.matiereId)?.nom} | ${a.justifiee ? 'Justifiée' : 'Non justifiée'}`;
    }).join('\n');

    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html><head><title>Rapport d'absences</title>
        <style>body{font-family:sans-serif;padding:2rem}h1{font-size:1.5rem}table{width:100%;border-collapse:collapse;margin-top:1rem}th,td{border:1px solid #ddd;padding:8px;text-align:left;font-size:12px}th{background:#f5f5f5}</style></head>
        <body><h1>Rapport d'absences — ${format(new Date(), 'dd/MM/yyyy')}</h1>
        <p>${filtered.length} absence(s) trouvée(s)</p>
        <table><tr><th>Date</th><th>Étudiant</th><th>Classe</th><th>Matière</th><th>Statut</th><th>Motif</th></tr>
        ${filtered.map(a => {
          const etu = etudiants.find(e => e.id === a.etudiantId);
          return `<tr><td>${a.date}</td><td>${etu?.nom} ${etu?.prenom}</td><td>${classes.find(c => c.id === a.classeId)?.nom}</td><td>${matieres.find(m => m.id === a.matiereId)?.nom}</td><td>${a.justifiee ? 'Justifiée' : 'Non justifiée'}</td><td>${a.motif || '-'}</td></tr>`;
        }).join('')}
        </table></body></html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
    toast({ title: 'Rapport PDF généré' });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Export des données</h1>

      <Card>
        <CardHeader><CardTitle className="text-base">Filtres</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <div className="space-y-2">
            <Label>Classe</Label>
            <Select value={filterClasse} onValueChange={setFilterClasse}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes</SelectItem>
                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.nom}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Date début</Label>
            <Input type="date" value={dateDebut} onChange={e => setDateDebut(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Date fin</Label>
            <Input type="date" value={dateFin} onChange={e => setDateFin(e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button onClick={exportCSV}><Download className="mr-2 h-4 w-4" /> Exporter en CSV ({filtered.length})</Button>
        <Button variant="outline" onClick={exportPDF}><Download className="mr-2 h-4 w-4" /> Exporter en PDF ({filtered.length})</Button>
      </div>

      <p className="text-sm text-muted-foreground">{filtered.length} absence(s) correspondent aux filtres sélectionnés</p>
    </div>
  );
}
