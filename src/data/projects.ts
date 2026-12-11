import { Icons } from "../components/ui/icons/icons";
import type { LocalizedText } from "../i18n/ui";

interface Project {
    title: LocalizedText;
    description: LocalizedText;
    icon: Icons;
    tech: string[];
    live: string;
    source: string;
}

export const projects: Project[] = [
    {
        title: { es: "Portafolio y blog", en: "Portfolio & Blog" },
        description: {
            es: "Mi portafolio y blog personal, creado desde cero con un diseño minimalista en blanco y negro y un fondo animado.",
            en: "Personal portfolio and blog built from scratch with a minimal, monochrome design and animated background.",
        },
        icon: Icons.ASTRO_WEB,
        tech: ["Astro", "Tailwind CSS", "daisyUI", "React"],
        live: "#",
        source: "https://github.com/Troy8203",
    },
    {
        title: "Ctrl+Dev",
        description: {
            es: "Diseñé y desarrollé el sitio de un grupo gratuito de estudio de desarrollo web. Ofrece rutas de aprendizaje que van de los fundamentos al backend y la nube, con sesiones presenciales y transmisiones en Twitch.",
            en: "Landing page for a free web development study group I designed and developed. Structured learning paths from fundamentals to backend and cloud, with in-person sessions and Twitch livestreams.",
        },
        icon: Icons.CODE,
        tech: ["Astro", "Tailwind CSS", "Docker"],
        live: "https://ctrl4dev.online/",
        source: "https://github.com/Troy8203/CtrlDev-LadingPage",
    },
    {
        title: "AstrasIO",
        description: {
            es: "Página sobre cómo influyen la humedad, la temperatura y la luz en el crecimiento de las plantas.",
            en: "Landing page about how plants can thrive under different environmental conditions such as humidity, temperature and light.",
        },
        icon: Icons.REACT,
        tech: ["Vite", "React", "Tailwind CSS", "TypeScript"],
        live: "https://astra-io.netlify.app/",
        source: "https://github.com/Troy8203/Spaceapps",
    },
    {
        title: "Hoolie Blog",
        description: {
            es: "Blog creado con Jekyll para publicar artículos en Markdown sobre análisis y diseño de sistemas de información.",
            en: "Blog built with Jekyll to easily publish markdown posts about analysis and design of information systems.",
        },
        icon: Icons.JAVASCRIPT,
        tech: ["Jekyll", "Bootstrap", "JavaScript"],
        live: "https://troy8203.github.io/HooliLandingPage/",
        source: "https://github.com/Troy8203/HooliLandingPage",
    },
    {
        title: "Browser Detection",
        description: {
            es: "Proyecto en JavaScript puro que identifica el navegador del visitante. Incluye diseño adaptable y modo oscuro.",
            en: "Small vanilla JavaScript project that detects the user's browser, with responsive design and dark mode.",
        },
        icon: Icons.HTML,
        tech: ["HTML", "CSS", "JavaScript"],
        live: "https://troy8203.github.io/BrowserDectetion/",
        source: "https://github.com/Troy8203/BrowserDectetion",
    },
];
