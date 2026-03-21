import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";

interface LinksType {
  key: string;
  label: string;
  href: string;
}

function Header() {
  const links = useMemo<LinksType[]>(
    () => [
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
    ],
    [],
  );

  const location = useLocation();

  return (
    <div className="bg-red-400 min-h-12 py-2 px-6 flex justify-between items-center">
      <Link to={"/"}>Logo</Link>
      <div className="flex items-center gap-4">
        {links.map((link) => (
          <Link
            to={link.href}
            key={link.key}
            className={link.href == location.pathname ? "underline" : ""}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Header;
