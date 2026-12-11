import { Icons } from "../components/ui/icons/icons";
import { ui, type LocalizedText } from "../i18n/ui";

export interface Social {
    icon: Icons;
    href: string;
    label: LocalizedText;
    hoverClass: string;
}

export const contact = {
    email: "troysg8203@gmail.com",
};

export const socials: Social[] = [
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
    {
        icon: Icons.CODE,
        href: "#projects",
        label: ui.portfolio,
        hoverClass: "hover:text-base-content",
    },
];
