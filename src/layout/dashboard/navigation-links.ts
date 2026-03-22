export interface LinksType {
  key: string;
  label: string;
  href: string;
}

export const navigationLinks: LinksType[] = [
  {
    key: "home",
    label: "home",
    href: "/dashboard",
  },
  {
    key: "about",
    label: "About",
    href: "/dashboard/about",
  },
  {
    key: "contact-us",
    label: "Contact",
    href: "/dashboard/contact-us",
  },
];
