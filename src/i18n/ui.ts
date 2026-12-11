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
    blog: "Blog",
    home: { es: "Inicio", en: "Home" },
    about: { es: "Sobre mí", en: "About" },
    projects: { es: "Proyectos", en: "Projects" },
    previewImage: { es: "Ver captura", en: "View screenshot" },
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
    experience: { es: "Experiencia profesional", en: "Professional experience" },
    experienceTitle: { es: "Dónde he trabajado", en: "Where I've worked" },
    education: { es: "Formación", en: "Education" },
    educationTitle: { es: "Dónde estudié", en: "Where I studied" },
    languages: { es: "Idiomas", en: "Languages" },
    languageTitle: { es: "Formación en idiomas", en: "Language studies" },
    projectsLabel: { es: "Mis proyectos", en: "My Projects" },
    projectsTitle: { es: "Otros proyectos", en: "Other projects" },
    contactTitle: { es: "Hablemos", en: "Get in Touch" },
    contactForm: {
        message: { es: "Tu mensaje", en: "Your message" },
        subject: { es: "Mensaje desde el portafolio", en: "Message from the portfolio" },
        submit: { es: "Enviar", en: "Send" },
        hint: {
            es: "Podrás revisar y enviar el mensaje desde tu aplicación de correo.",
            en: "You can review and send the message from your email app.",
        },
    },
    blogComingSoon: {
        es: "Estoy preparando el blog. Pronto publicaré los primeros artículos.",
        en: "We're working on this — posts coming soon.",
    },
    backHome: { es: "Volver al inicio", en: "Back to home" },
};
