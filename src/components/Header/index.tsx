import { ChevronDownIcon, CookieIcon, MoonIcon, Grid3X3Icon, UserIcon } from "lucide-react";
import { Button } from "../Button";
import { Separator } from "../Separator";
import { Logo } from "../Logo";
import { Menu } from "../Menu";
import styles from "./styles.module.css";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps): JSX.Element {
  return (
    <header className={`${styles.header} ${className || ""}`}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <Logo />
        </div>

        <Menu />

        <div className={styles.rightSection}>
          <Separator orientation="vertical" className={styles.separator} />
          
          <div className={styles.languageSelector}>
            <span className={styles.languageText}>PT</span>
            <ChevronDownIcon className={styles.chevronIcon} />
          </div>

          <div className={styles.iconGroup}>
            <Button variant="ghost" size="icon" className={styles.iconButton}>
              <CookieIcon className={styles.icon} />
            </Button>
            
            <Button variant="ghost" size="icon" className={styles.iconButton}>
              <MoonIcon className={styles.icon} />
            </Button>
            
            <Button variant="ghost" size="icon" className={styles.iconButton}>
              <Grid3X3Icon className={styles.icon} />
            </Button>
          </div>

          <Button variant="default" className={styles.loginButton}>
            <UserIcon className={styles.userIcon} />
            Entrar com gov.br
          </Button>
        </div>
      </div>
    </header>
  );
}
