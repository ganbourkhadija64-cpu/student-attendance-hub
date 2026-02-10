import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAbsences, getEtudiants, getClasses, getSeances } from '@/services/api';
import { Absence, Etudiant, Classe } from '@/types';
import { Users, UserX, Percent, School } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['hsl(var(--primary))', 'hsl(var(--destructive))', 'hsl(222 47% 31%)', 'hsl(210 40% 50%)'];

export default function AdminDashboard() {
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [seanceCount, setSeanceCount] = useState(0);

  useEffect(() => {
    Promise.all([getAbsences(), getEtudiants(), getClasses(), getSeances()]).then(([a, e, c, s]) => {
      setAbsences(a); setEtudiants(e); setClasses(c); setSeanceCount(s.length);
    });
  }, []);

  const totalAbsences = absences.length;
  const justifiees = absences.filter(a => a.justifiee).length;
  const tauxAbsenteisme = seanceCount > 0 && etudiants.length > 0
    ? ((totalAbsences / (seanceCount * etudiants.length)) * 100).toFixed(1)
    : '0';

  // Top absents
  const absCountByStudent: Record<string, number> = {};
  absences.forEach(a => { absCountByStudent[a.etudiantId] = (absCountByStudent[a.etudiantId] || 0) + 1; });
  const topAbsents = Object.entries(absCountByStudent)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => {
      const etu = etudiants.find(e => e.id === id);
      return { nom: etu ? `${etu.nom} ${etu.prenom}` : id, absences: count };
    });

  // Par classe
  const absParClasse = classes.map(c => ({
    name: c.nom,
    absences: absences.filter(a => a.classeId === c.id).length,
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tableau de bord</h1>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total absences</CardTitle>
            <UserX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAbsences}</div>
            <p className="text-xs text-muted-foreground">{justifiees} justifiées</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Taux d'absentéisme</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{tauxAbsenteisme}%</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Étudiants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{etudiants.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Classes</CardTitle>
            <School className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{classes.length}</div></CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Top étudiants les plus absents</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topAbsents}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nom" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="absences" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Absences par classe</CardTitle></CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={absParClasse} dataKey="absences" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {absParClasse.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
