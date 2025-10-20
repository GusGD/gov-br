import React from "react";
import styles from "./styles.module.css";

interface ServiceCardProps {
  title: string;
  description: string;
  className?: string;
}

export function ServiceCard({ title, description, className }: ServiceCardProps): JSX.Element {
  return (
    <div className={`${styles.serviceCard} ${className || ""}`}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
