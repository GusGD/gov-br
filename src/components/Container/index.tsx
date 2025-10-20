import React from "react";
import styles from "./styles.module.css";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps): JSX.Element {
  return (
    <div className={`${styles.container} ${className || ""}`}>
      {children}
    </div>
  );
}
