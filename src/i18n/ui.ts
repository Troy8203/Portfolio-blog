// El texto simple se comparte; se puede añadir la traducción al mismo campo.
export type LocalizedText = string | { es: string; en?: string };

export function useTranslations(locale: string | undefined) {
    return (text: LocalizedText) => {
        if (typeof text === "string") return text;
        return locale === "en" ? (text.en ?? text.es) : text.es;
    };
}

export const ui = {
    portfolio: { es: "Portafolio", en: "Portfolio" },
    siteDescription: {
        es: "Portafolio y blog de Roy Ayala, desarrollador web.",
        en: "Portfolio and blog of Roy Ayala, web developer.",
    },
    home: { es: "Inicio", en: "Home" },
    about: { es: "Sobre mí", en: "About" },
    projects: { es: "Proyectos", en: "Projects" },
    contact: { es: "Contacto", en: "Contact" },
    theme: { es: "Cambiar tema", en: "Switch theme" },
    switchLanguage: { es: "Cambiar a inglés", en: "Switch to Spanish" },
    hero: {
        intro: { es: "Me llamo", en: "My name is" },
        role: { es: "Desarrollador frontend y de aplicaciones", en: "Frontend & App Developer" },
        bio: {
            es: "Me gusta crear aplicaciones web atractivas e interactivas. Uso tecnologías modernas para que funcionen bien en cualquier pantalla.",
            en: "I am a frontend developer who loves to create beautiful and interactive web applications. I am passionate about using the latest technologies to build modern and responsive web applications.",
        },
    },
    aboutTitle: { es: "Un poco sobre mí", en: "A little bit about me" },
    aboutIntro: { es: "Llevo más de", en: "I have been working for over" },
    aboutExperience: { es: "3 años desarrollando software", en: "3 years as a software developer" },
    aboutFocus: {
        es: "Me especializo en el desarrollo frontend y de aplicaciones para la web y dispositivos móviles.",
        en: "I focus on frontend and application development, building modern, responsive experiences for the web and mobile.",
    },
    experience: { es: "Experiencia laboral", en: "Work Experience" },
    experienceTitle: { es: "Dónde he trabajado", en: "Where I've worked" },
    education: { es: "Formación", en: "Education" },
    educationTitle: { es: "Dónde estudié", en: "Where I studied" },
    projectsLabel: { es: "Mis proyectos", en: "My Projects" },
    projectsTitle: { es: "Mis últimos trabajos", en: "Check out my latest work" },
    projectsIntro: {
        es: "He trabajado en proyectos que van desde sitios web sencillos hasta aplicaciones complejas. Estos son algunos de mis favoritos.",
        en: "I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.",
    },
    live: { es: "Ver sitio", en: "Live" },
    source: { es: "Código fuente", en: "Source" },
    contactTitle: { es: "Hablemos", en: "Get in Touch" },
    contactIntro: { es: "¿Quieres conversar? Envíame un", en: "Want to chat? Send me an" },
    email: { es: "correo electrónico", en: "email" },
    contactPlatforms: {
        es: "o escríbeme en cualquiera de estas plataformas.",
        en: "or reach out on any of these platforms.",
    },
    blogDescription: {
        es: "El blog de Roy Ayala está en construcción.",
        en: "Roy Ayala's blog is under construction.",
    },
    blogComingSoon: {
        es: "Estoy preparando el blog. Pronto publicaré los primeros artículos.",
        en: "We're working on this — posts coming soon.",
    },
    backHome: { es: "Volver al inicio", en: "Back to home" },
};
