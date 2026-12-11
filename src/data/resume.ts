import { Icons } from "../components/ui/icons/icons";
import type { LocalizedText } from "../i18n/ui";

export interface StackItem {
    icon: Icons;
    label: string;
}

export interface TimelineItem {
    icon?: Icons;
    image?: string;
    title: string;
    subtitle: LocalizedText;
    period: string;
}

export const stack: StackItem[] = [
    { icon: Icons.TYPESCRIPT, label: "TypeScript" },
    { icon: Icons.REACT, label: "React" },
    { icon: Icons.VITE, label: "Vite" },
    { icon: Icons.TAILWIND, label: "Tailwind CSS" },
    { icon: Icons.NESTJS, label: "NestJS" },
    { icon: Icons.NODEJS, label: "Node.js" },
    { icon: Icons.POSTGRESQL, label: "PostgreSQL" },
    { icon: Icons.REACT, label: "React Native" },
];

export const experience: TimelineItem[] = [
    {
        icon: Icons.CODE,
        title: "Proyectatech",
        subtitle: { es: "Desarrollador web", en: "Web developer" },
        period: "2024",
    },
    {
        icon: Icons.CODE,
        title: "AGETIC",
        subtitle: { es: "Desarrollador frontend", en: "Frontend Developer" },
        period: "2024 - 2025",
    },
    {
        icon: Icons.TOOL,
        title: "Sinergiya Software",
        subtitle: { es: "Desarrollador frontend y móvil", en: "Frontend & Mobile Developer" },
        period: "2022 - 2024",
    },
];

export const education: TimelineItem[] = [
    {
        image: "/logos/umsa.png",
        title: "UMSA - Universidad Mayor de San Andrés",
        subtitle: { es: "Informática", en: "Computer Science" },
        period: "2019 - 2026",
    },
];
