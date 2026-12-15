import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Library,
  Megaphone,
  NotebookPen,
  UserRound,
  Users,
  UserSquare2,
} from "lucide-react";
import type { PortalNavGroup } from "./PortalShell";

export const studentNav: PortalNavGroup[] = [
  {
    label: "Mi aprendizaje",
    items: [
      { to: "/aula", label: "Inicio", icon: LayoutDashboard, exact: true },
      { to: "/aula/cursos", label: "Mis cursos", icon: BookOpen },
      { to: "/aula/agenda", label: "Próximas clases", icon: CalendarDays },
      { to: "/aula/entregas", label: "Actividades y entregas", icon: ClipboardCheck },
      { to: "/aula/progreso", label: "Seguimiento académico", icon: BarChart3 },
    ],
  },
  {
    label: "Mi cuenta",
    items: [
      { to: "/aula/avisos", label: "Avisos", icon: Megaphone },
      { to: "/aula/certificados", label: "Certificados", icon: Award },
      { to: "/aula/perfil", label: "Perfil", icon: UserRound },
    ],
  },
];

export const teacherNav: PortalNavGroup[] = [
  {
    label: "Enseñanza",
    items: [
      { to: "/docente", label: "Inicio", icon: LayoutDashboard, exact: true },
      { to: "/docente/cursos", label: "Mis cursos", icon: BookOpen },
      { to: "/docente/agenda", label: "Próximas clases", icon: CalendarDays },
    ],
  },
  {
    label: "Seguimiento",
    items: [
      { to: "/docente/entregas", label: "Entregas por corregir", icon: ClipboardCheck },
      { to: "/docente/estudiantes", label: "Estudiantes", icon: Users },
      { to: "/docente/comunicaciones", label: "Comunicaciones", icon: Megaphone },
    ],
  },
];

export const adminNav: PortalNavGroup[] = [
  {
    label: "General",
    items: [{ to: "/institucional", label: "Dashboard", icon: LayoutDashboard, exact: true }],
  },
  {
    label: "Comunidad",
    items: [
      { to: "/institucional/inscripciones", label: "Inscripciones", icon: FileText },
      { to: "/institucional/estudiantes", label: "Estudiantes", icon: GraduationCap },
      { to: "/institucional/accesos", label: "Accesos e invitaciones", icon: KeyRound },
      { to: "/institucional/docentes", label: "Docentes", icon: UserSquare2 },
    ],
  },
  {
    label: "Académico",
    items: [
      { to: "/institucional/academico", label: "Programas y cursos", icon: Library },
      { to: "/institucional/calificaciones", label: "Calificaciones", icon: NotebookPen },
      { to: "/institucional/certificados", label: "Certificados", icon: Award },
    ],
  },
  {
    label: "Institución",
    items: [
      { to: "/institucional/comunicaciones", label: "Comunicaciones", icon: Inbox },
      { to: "/institucional/reportes", label: "Reportes", icon: BarChart3 },
      { to: "/institucional/institucion", label: "Información general", icon: Building2 },
    ],
  },
];
