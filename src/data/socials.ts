import { Icons } from "../components/ui/icons/icons";

export interface Social {
    icon: Icons;
    href: string;
    label: string;
    hoverClass: string;
}

export const socials: Social[] = [
    {
        icon: Icons.MAIL,
        href: "mailto:troysg8203@gmail.com",
        label: "Email",
        hoverClass: "hover:text-red-300",
    },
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
