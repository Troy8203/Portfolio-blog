import type { ImageMetadata } from "astro";
import type { LocalizedText } from "../i18n/ui";

export interface ProjectPreview {
    image: ImageMetadata;
    darkImage?: ImageMetadata;
    alt: LocalizedText;
    imageWidth?: number;
    imageHeight?: number;
    stiffness?: number;
    damping?: number;
    tilt?: boolean;
}

export interface Project {
    title: LocalizedText;
    description?: LocalizedText;
    year?: string;
    /** Añadir la URL cuando esté lista la ficha del proyecto. */
    href?: string;
    preview?: ProjectPreview;
}

export const projects: Project[] = [
    {
        title: "Accredita Lab",
        year: "2026",
        description: {
            es: "Aula virtual con gestión de cursos y verificación pública de certificados.",
            en: "Virtual classroom with course management and public certificate verification.",
        },
    },
    {
        title: "StreamCast",
        year: "2025",
        description: {
            es: "Plataforma para gestionar pantallas, transmisiones en vivo y anuncios.",
            en: "Platform for managing screens, live streams and announcements.",
        },
    },
    {
        title: "Ctrl+Dev",
        year: "2022",
        description: {
            es: "Sitio de un grupo de estudio con un blog de cursos de desarrollo web.",
            en: "Study group website with a blog for web development courses.",
        },
    },
    {
        title: "DotScan",
        description: {
            es: "Aplicación móvil para traducir entre braille y texto en ambas direcciones.",
            en: "Mobile app for translating between braille and plain text in both directions.",
        },
    },
];
