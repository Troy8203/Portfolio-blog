import type { ImageMetadata } from "astro";
import diplomadoLogo from "../assets/logos/diplomado-umsa.webp";
import umsaLogo from "../assets/logos/umsa.webp";
import codex from "../assets/projects/codex.webp";
import concordiaLight from "../assets/projects/concordia-light.webp";
import concordiaDark from "../assets/projects/concordia-dark.webp";
import galileo from "../assets/projects/galileo.webp";
import pacsLight from "../assets/projects/pacs-visor-light.webp";
import pacsDark from "../assets/projects/pacs-visor-dark.webp";
import hermesLight from "../assets/projects/hermes-light.webp";
import hermesDark from "../assets/projects/hermes-dark.webp";
import docsLight from "../assets/projects/sinergya-docs-light.webp";
import docsDark from "../assets/projects/sinergya-docs-dark.webp";
import { Icons } from "../components/ui/icons/icons";
import type { LocalizedText } from "../i18n/ui";
import type { Project } from "./projects";

export const profile = {
    name: "Roy Alan Ayala Ruiz",
    displayName: "Roy Ayala",
    location: "La Paz, Bolivia",
    tags: ["JavaScript", "TypeScript", "Astro", "React"],
};

export interface StackItem {
    icon: Icons;
    label: string;
}

export interface TimelineItem {
    image?: ImageMetadata;
    title: LocalizedText;
    subtitle?: LocalizedText;
    period: LocalizedText;
    description?: LocalizedText;
    projects?: Project[];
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

// Añadir las nuevas entradas al final; la línea del tiempo muestra primero la más reciente.
export const experience: TimelineItem[] = [
    {
        title: "Elemental Academia Tecnológica",
        subtitle: { es: "Mentor tecnológico", en: "Technology mentor" },
        period: "2022",
        description: {
            es: "Enseñé diseño y modelado 3D a jóvenes con Onshape y Tinkercad.",
            en: "I taught young people 3D design and modeling with Onshape and Tinkercad.",
        },
        projects: [{
            title: { es: "Talleres de modelado 3D", en: "3D modeling workshops" },
            description: { es: "Formación práctica en diseño de piezas.", en: "Hands-on training in part design." },
        }],
    },
    {
        title: "ProyektaTech",
        subtitle: { es: "Desarrollador frontend", en: "Frontend developer" },
        period: "2022",
        description: {
            es: "Desarrollé la página principal de la organización con WordPress, HTML, CSS y JavaScript.",
            en: "I built the organization's homepage with WordPress, HTML, CSS and JavaScript.",
        },
        projects: [{
            title: { es: "Sitio institucional", en: "Organization website" },
            description: { es: "Actividades y publicaciones de ProyektaTech.", en: "Activities and publications from ProyektaTech." },
        }],
    },
    {
        title: "AGETIC",
        subtitle: { es: "Pasante de DevOps y Automatización de Software", en: "DevOps and software automation intern" },
        period: "2024",
        description: {
            es: "Medí tiempos de respuesta y consumo de recursos con k6. Automaticé el monitoreo con Prometheus, Grafana y Docker y realicé auditorías de caja blanca con Burp Suite.",
            en: "I measured response times and resource usage with k6, automated monitoring with Prometheus, Grafana and Docker, and performed white-box audits with Burp Suite.",
        },
        projects: [{
            title: { es: "Proxy de blockchain", en: "Blockchain proxy" },
            description: { es: "Monitoreo y pruebas de rendimiento.", en: "Monitoring and performance testing." },
        }],
    },
    {
        title: "AGETIC",
        subtitle: { es: "Consultor en línea — Desarrollo web", en: "Online consultant — Web development" },
        period: "2025",
        description: {
            es: "Propuse en Figma un rediseño de la página principal. Implementé el registro de planes PISI con React y Next.js, informes PDF con NestJS y Canvas y editores Markdown con sanitización de contenido.",
            en: "I proposed a homepage redesign in Figma. I implemented PISI plan registration with React and Next.js, PDF reporting with NestJS and Canvas, and Markdown editors with content sanitization.",
        },
        projects: [{
            title: { es: "Plataforma de Planes de Gobierno Electrónico", en: "E-Government Plans Platform" },
            description: { es: "Registro de planes de seguridad y generación de informes.", en: "Security plan registration and reporting." },
        }],
    },
    {
        title: "Oncoclinic – Sinergya Software",
        subtitle: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
        period: { es: "Febrero de 2026 – diciembre de 2026", en: "February 2026 – December 2026" },
        description: {
            es: "Desarrollé aplicaciones web y móviles para equipos clínicos, de recursos humanos, de ventas y de atención al cliente.",
            en: "I built web and mobile applications for clinical, human resources, sales and customer support teams.",
        },
        projects: [
            {
                title: "Concordia",
                preview: {
                    image: concordiaLight, darkImage: concordiaDark,
                    alt: { es: "Calendario semanal de Concordia con horarios de trabajo y registros de entrada y salida.", en: "Concordia weekly calendar with work schedules and clock-in and clock-out records." },
                },
                description: { es: "Plataforma web y móvil de recursos humanos y control de asistencia.", en: "Web and mobile platform for HR and attendance tracking." },
            },
            {
                title: "PACS Oncoclinic",
                preview: {
                    image: pacsLight, darkImage: pacsDark,
                    alt: { es: "Visor de microscopía integrado en PACS Oncoclinic con una muestra de tejido y la lista de estudios.", en: "PACS Oncoclinic’s integrated microscopy viewer showing a tissue sample and the study list." },
                },
                description: { es: "Panel de estudios médicos con visor de imágenes y muestras de patología.", en: "Medical study dashboard with a viewer for imaging and pathology samples." },
            },
            {
                title: "Rosalind Genes",
                description: { es: "Plataforma de análisis genómico para consultar variantes y biomarcadores.", en: "Genomic analysis platform for reviewing variants and biomarkers." },
            },
            {
                title: "Galileo app",
                preview: {
                    image: galileo, imageWidth: 400, imageHeight: 195,
                    alt: { es: "Pantalla de inicio de Galileo app con la opción de escanear documentos y la lista de actividades recientes.", en: "Galileo app home screen with document scanning and recent activity." },
                },
            },
            {
                title: "Codex App",
                preview: {
                    image: codex, imageWidth: 400, imageHeight: 195,
                    alt: { es: "Facturación electrónica en la aplicación móvil Codex.", en: "Electronic invoicing in the Codex mobile app." },
                },
                description: { es: "Punto de venta móvil con registro por QR y notificaciones.", en: "Mobile point of sale with QR registration and notifications." },
            },
            {
                title: "Hermes WA",
                preview: {
                    image: hermesLight, darkImage: hermesDark,
                    alt: { es: "Bandeja de chats de Hermes WA con una conversación de WhatsApp abierta y archivos adjuntos.", en: "Hermes WA chat inbox with an open WhatsApp conversation and file attachments." },
                },
                description: { es: "CRM de atención al cliente por WhatsApp.", en: "CRM for customer support over WhatsApp." },
            },
            {
                title: "Argon",
                description: { es: "Sistema de laboratorio clínico para gestionar órdenes y resultados.", en: "Clinical laboratory system for managing orders and results." },
            },
            {
                title: "Sinergya Docs",
                preview: {
                    image: docsLight, darkImage: docsDark,
                    alt: { es: "Catálogo de Sinergya Docs con buscador de manuales por proyecto.", en: "Sinergya Docs catalog with searchable project manuals." },
                },
                description: { es: "Portal de manuales con un asistente de consulta por proyecto.", en: "Documentation portal with a project-specific assistant." },
            },
        ],
    },
];

const umsa = "Universidad Mayor de San Andrés (UMSA)";

export const education: TimelineItem[] = [
    {
        title: { es: "Bachillerato", en: "High school diploma" },
        subtitle: "Don Bosco «El Prado»",
        period: "2017",
    },
    {
        title: { es: "Licenciatura en Informática, mención en Ingeniería en Sistemas", en: "Degree in Computer Science, specialization in Systems Engineering" },
        subtitle: umsa,
        period: "2019–2026",
        image: umsaLogo,
    },
    {
        title: { es: "Diplomado en Educación Superior", en: "Diploma in Higher Education" },
        subtitle: umsa,
        period: "2026",
        image: diplomadoLogo,
    },
];

export const languages: TimelineItem[] = [
    {
        title: { es: "Inglés B2 (MCER)", en: "English B2 (CEFR)" },
        subtitle: "Centro de Enseñanza y Traducción de Idiomas (CETI), Lingüística–UMSA",
        period: "2024–2026",
    },
];
