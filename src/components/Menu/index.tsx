import React from "react";
import styles from "./styles.module.css";

interface MenuProps {
  className?: string;
}

const navigationLinks = [
  { label: "Órgãos do Governo", href: "#" },
  { label: "Acesso à Informação", href: "#" },
  { label: "Legislação", href: "#" },
  { label: "Acessibilidade", href: "#" },
];

export function Menu({ className }: MenuProps): JSX.Element {
  return (
    <nav className={`${styles.menu} ${className || ""}`}>
      {navigationLinks.map((link, index) => (
        <a
          key={index}
          href={link.href}
          className={styles.menuLink}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
