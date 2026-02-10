import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard, UserCheck, Users, BookOpen, School, FileText, Download, LogOut, GraduationCap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const adminItems = [
  { title: 'Tableau de bord', url: '/', icon: LayoutDashboard },
  { title: 'Absences', url: '/absences', icon: UserCheck },
  { title: 'Étudiants', url: '/etudiants', icon: Users },
  { title: 'Classes', url: '/classes', icon: School },
  { title: 'Matières', url: '/matieres', icon: BookOpen },
  { title: 'Justifications', url: '/justifications', icon: FileText },
  { title: 'Export', url: '/export', icon: Download },
];

const enseignantItems = [
  { title: 'Tableau de bord', url: '/', icon: LayoutDashboard },
  { title: 'Saisie absences', url: '/absences/saisie', icon: UserCheck },
  { title: 'Mes absences', url: '/absences', icon: FileText },
];

export function AppSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const items = user?.role === 'admin' ? adminItems : enseignantItems;

  return (
    <Sidebar className="border-r">
      <div className="flex items-center gap-2 px-4 py-4 border-b">
        <GraduationCap className="h-6 w-6 text-primary" />
        <span className="font-bold text-sm">AbsTrack</span>
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map(item => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === '/'}
                      className="hover:bg-accent/50"
                      activeClassName="bg-accent text-accent-foreground font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className="mt-auto border-t p-4">
        <div className="text-xs text-muted-foreground mb-2">
          {user?.prenom} {user?.nom}
          <span className="ml-1 rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary uppercase">{user?.role}</span>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start" onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" /> Déconnexion
        </Button>
      </div>
    </Sidebar>
  );
}
