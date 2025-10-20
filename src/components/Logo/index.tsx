import React from "react";
import styles from "./styles.module.css";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps): JSX.Element {
  return (
    <div className={`${styles.logo} ${className || ""}`}>
      <img 
        src="/govbr.webp" 
        alt="gov.br" 
        className={styles.logoImage}
      />
    </div>
  );
}
