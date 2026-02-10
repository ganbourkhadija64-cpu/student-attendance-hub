import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getAbsences, getMatieres, getClasses, getEtudiants } from '@/services/api';
import { Absence, Matiere, Classe } from '@/types';
import { UserCheck, BookOpen, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function EnseignantDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [etudiantCount, setEtudiantCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    Promise.all([getAbsences(), getMatieres(), getClasses(), getEtudiants()]).then(([a, m, c, e]) => {
      const mesMatieres = m.filter(mat => mat.enseignantId === user.id);
      const mesMatIds = mesMatieres.map(mat => mat.id);
      const mesClasseIds = [...new Set(mesMatieres.flatMap(mat => mat.classeIds))];
      setMatieres(mesMatieres);
      setClasses(c.filter(cl => mesClasseIds.includes(cl.id)));
      setAbsences(a.filter(ab => mesMatIds.includes(ab.matiereId)));
      setEtudiantCount(e.filter(et => mesClasseIds.includes(et.classeId)).length);
    });
  }, [user]);

  const absParMatiere = matieres.map(m => ({
    name: m.nom,
    absences: absences.filter(a => a.matiereId === m.id).length,
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mon tableau de bord</h1>
        <Button onClick={() => navigate('/absences/saisie')}>
          <UserCheck className="mr-2 h-4 w-4" /> Saisir des absences
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Mes absences relevées</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{absences.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Mes matières</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{matieres.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Mes étudiants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><div className="text-2xl font-bold">{etudiantCount}</div></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Absences par matière</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={absParMatiere}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="absences" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
