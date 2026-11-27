import { useEffect, useRef } from "react";
import { branches } from "../data";
import { useStuckHeader } from "../hooks";

const links = [
  { href: "#zones", id: "zones", label: "Залы" },
  { href: "#gear", id: "gear", label: "ПК" },
  { href: "#price", id: "price", label: "Цены" },
  { href: "#branches", id: "branches", label: "Адреса" },
  { href: "#book", id: "book", label: "Запись" },
];

type Props = {
  open: boolean;
  active: string;
  onOpen: (open: boolean) => void;
};

export function Header({ open, active, onOpen }: Props) {
  const stuck = useStuckHeader();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) firstLinkRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpen]);

  return (
    <header className={`site-header${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
      <a className="logo" href="#top">
        <span className="logo__mark" aria-hidden="true">
          P
        </span>
        <span className="logo__word">
          <strong>PAC</strong>
          <small>GAME CLUB</small>
        </span>
      </a>

      <nav className="nav-desktop" aria-label="Разделы">
        {links.map((link) => (
          <a key={link.id} href={link.href} aria-current={active === link.id ? "true" : undefined}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="btn btn-ghost call-link" href="#branches">
        Позвонить
      </a>
      <div className="call-stack">
        {branches.map((branch) => (
          <a key={branch.id} href={`tel:${branch.phone}`}>
            <span>{branch.short}</span>
            {branch.phoneText}
          </a>
        ))}
      </div>

      <button
        ref={burgerRef}
        className="burger"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => onOpen(!open)}
      >
        <span className="sr">{open ? "Закрыть меню" : "Открыть меню"}</span>
        <i />
        <i />
      </button>

      {open ? (
        <nav id="mobile-nav" className="nav-panel" aria-label="Разделы">
          {links.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              onClick={() => onOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="nav-panel__phones">
            {branches.map((branch) => (
              <a key={branch.id} href={`tel:${branch.phone}`} onClick={() => onOpen(false)}>
                {branch.short}
                <strong>{branch.phoneText}</strong>
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
