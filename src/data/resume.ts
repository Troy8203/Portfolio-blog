import { Icons } from "../components/ui/icons/icons";

export interface StackItem {
    icon: Icons;
    label: string;
}

export interface TimelineItem {
    icon?: Icons;
    image?: string;
    title: string;
    subtitle: string;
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
        subtitle: "Web site developer",
        period: "2024",
    },
    {
        icon: Icons.CODE,
        title: "AGETIC",
        subtitle: "Frontend Developer",
        period: "2024 - 2025",
    },
    {
        icon: Icons.TOOL,
        title: "Sinergiya Software",
        subtitle: "Frontend Developer - Mobile Developer",
        period: "2022 - 2024",
    },
];

export const education: TimelineItem[] = [
    {
        image: "/logos/umsa.png",
        title: "UMSA - Universidad Mayor de San Andrés",
        subtitle: "Computer Science (Informática)",
        period: "2019 - 2026",
    },
];
