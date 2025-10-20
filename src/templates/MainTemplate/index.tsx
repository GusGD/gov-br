import React from "react";
import styles from "./styles.module.css";
import { Header } from "../../components/Header";
import { HamburgerMenu } from "../../components/HamburgerMenu";
import { Footer } from "../../components/Footer";

interface MainTemplateProps {
  children: React.ReactNode;
}

export function MainTemplate({ children }: MainTemplateProps): JSX.Element {
  return (
    <div className={styles.mainTemplate}>
      <Header />
      <HamburgerMenu />
      <main className={styles.main}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
