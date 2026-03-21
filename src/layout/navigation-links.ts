export interface LinksType {
  key: string;
  label: string;
  href: string;
}

export const navigationLinks: LinksType[] = [
  {
    key: "home",
    label: "home",
    href: "/",
  },
  {
    key: "about",
    label: "About",
    href: "/about",
  },
  {
    key: "contact-us",
    label: "Contact",
    href: "/contact-us",
  },
];
