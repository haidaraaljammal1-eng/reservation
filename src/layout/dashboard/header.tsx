import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { navigationLinks, type LinksType } from "../dashboard/navigation-links";

function Header() {
  const links = useMemo<LinksType[]>(() => navigationLinks, []);

  const location = useLocation();

  return (
    <div className="bg-blue-400 min-h-12 py-2 px-6 flex justify-between items-center">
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
