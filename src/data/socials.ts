import { Icons } from "../components/ui/icons/icons";
import { ui, type LocalizedText } from "../i18n/ui";

export interface Social {
    icon: Icons;
    href: string;
    label: LocalizedText;
    hoverClass: string;
}

export const email: Social = {
    icon: Icons.MAIL,
    href: "mailto:troysg8203@gmail.com",
    label: ui.email,
    hoverClass: "hover:text-red-300",
};

export const socials: Social[] = [
    email,
    {
        icon: Icons.GITHUB,
        href: "https://github.com/Troy8203",
        label: "GitHub",
        hoverClass: "hover:text-base-content",
    },
    {
        icon: Icons.LINKEDIN,
        href: "https://www.linkedin.com/in/roy-ayala-ruiz/",
        label: "LinkedIn",
        hoverClass: "hover:text-[#73b3f2]",
    },
];
