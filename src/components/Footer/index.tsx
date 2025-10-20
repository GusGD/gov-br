import React from "react";
import styles from "./styles.module.css";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps): JSX.Element {
  return (
    <footer className={`${styles.footer} ${className || ""}`}>
      <div className={styles.container}>
        <p className={styles.text}>
          <span className={styles.regularText}>
            Texto destinado a exibição das informações relacionadas à{" "}
          </span>
          <span className={styles.boldText}>
            licença de uso.
          </span>
        </p>
      </div>
    </footer>
  );
}
