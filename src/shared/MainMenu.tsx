import { NavLink } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

type Item = { to: string; label: string };

const NAV_LINKS: Item[] = [
  { to: "/index-7", label: "Home" },
  { to: "/about-3", label: "About" },
  { to: "/services-details", label: "Services" },
  { to: "/portfolio-1", label: "Portfolio" },
  { to: "/archive-1", label: "Blog" },
  { to: "/contact-2", label: "Contact" },
];

function MenuLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink to={to} className={({ isActive }) => (isActive ? "active" : undefined)}>
      {children}
    </NavLink>
  );
}

function LinkSwap({ label }: { label: string }) {
  return (
    <span className="at-link-swap">
      <span className="text-1">{label}</span>
      <span className="text-2">{label}</span>
    </span>
  );
}

export default function MainMenu() {
  return (
    <MainMenuRootList>
      {NAV_LINKS.map((l) => (
        <li key={l.label}>
          <MenuLink to={l.to}>
            <LinkSwap label={l.label} />
          </MenuLink>
        </li>
      ))}
    </MainMenuRootList>
  );
}
