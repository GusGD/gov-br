import { useState } from "react";
import { MenuIcon, XIcon, ChevronRightIcon } from "lucide-react";
import styles from "./styles.module.css";

interface HamburgerMenuProps {
  title?: string;
  className?: string;
}

interface SubSubSubMenuItem {
  title: string;
}

interface SubSubMenuItem {
  title: string;
  hasSubSubSubmenu?: boolean;
  subSubSubitems?: SubSubSubMenuItem[];
}

interface SubMenuItem {
  title: string;
  hasSubSubmenu?: boolean;
  subSubitems?: SubSubMenuItem[];
}

interface MenuItem {
  title: string;
  hasSubmenu?: boolean;
  subitems?: SubMenuItem[];
}

const menuData: MenuItem[] = [
  {
    title: "Temas em Destaque",
    hasSubmenu: true,
    subitems: [
      {
        title: "Educação",
        hasSubSubmenu: true,
        subSubitems: [
          {
            title: "Ensino Fundamental",
            hasSubSubSubmenu: true,
            subSubSubitems: [
              { title: "Ensino Fundamental I" },
              { title: "Ensino Fundamental II" }
            ]
          },
          { title: "Ensino Médio" },
          { title: "Ensino Superior" }
        ]
      },
      {
        title: "Saúde",
        hasSubSubmenu: true,
        subSubitems: [
          { title: "SUS" },
          { title: "Vacinação" }
        ]
      },
      {
        title: "Trabalho",
        hasSubSubmenu: true,
        subSubitems: [
          { title: "Emprego" },
          { title: "Seguro Desemprego" }
        ]
      }
    ]
  },
  { title: "Notícias" },
  { title: "Galeria de Aplicativos" },
  { title: "Acompanhe o Planalto" },
  { title: "Navegação" },
  { title: "Consultar minhas solicitações" },
  { title: "Órgãos do Governo" },
  { title: "Por dentro do Gov.br" },
  { title: "Canais do Executivo Federal" },
  { title: "Dados do Governo Federal" },
  { title: "Empresas e Negócios" }
];

export function HamburgerMenu({ 
  title = "Serviços e Informações do Brasil", 
  className 
}: HamburgerMenuProps): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLevel1, setHoveredLevel1] = useState<string | null>(null);
  const [hoveredLevel2, setHoveredLevel2] = useState<string | null>(null);
  const [hoveredLevel3, setHoveredLevel3] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setHoveredLevel1(null);
      setHoveredLevel2(null);
      setHoveredLevel3(null);
    }
  };

  const handleDropdownEnter = () => {};

  const handleDropdownLeave = () => {
    setHoveredLevel1(null);
    setHoveredLevel2(null);
    setHoveredLevel3(null);
  };

  return (
    <div className={`${styles.hamburgerMenu} ${className || ""}`}>
      <div className={styles.menuBar}>
        <button 
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? (
            <XIcon className={styles.icon} />
          ) : (
            <MenuIcon className={styles.icon} />
          )}
        </button>
        
        <span className={styles.menuTitle}>
          {title}
        </span>
      </div>

      {isOpen && (
        <div className={styles.dropdownMenu} onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
          <div className={styles.menuContent}>
            <div className={styles.leftColumn}>
              <div className={styles.menuSection}>
                <h3 className={styles.sectionTitle}>Serviços</h3>
                <ul className={styles.menuList}>
                  {menuData.map((item, index) => (
                    <li key={index} className={styles.menuItem}>
                      <a 
                        href="#" 
                        className={styles.menuLink}
                        onMouseEnter={() => {
                          if (item.hasSubmenu) {
                            setHoveredLevel1(item.title);
                            setHoveredLevel2(null);
                            setHoveredLevel3(null);
                          } else {
                            setHoveredLevel1(null);
                            setHoveredLevel2(null);
                            setHoveredLevel3(null);
                          }
                        }}
                      >
                        {item.title}
                        {item.hasSubmenu && <ChevronRightIcon className={styles.chevron} />}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {null}

            {hoveredLevel1 && (
              <div className={styles.submenuColumn}>
                <div className={styles.menuSection}>
                  <h3 className={styles.sectionTitle}>Categorias</h3>
                  <ul className={styles.menuList}>
                    {menuData[0].subitems?.map((subItem, subIndex) => (
                      <li key={subIndex} className={styles.menuItem}>
                        <a 
                          href="#" 
                          className={styles.menuLink}
                          onMouseEnter={() => {
                            if (subItem.hasSubSubmenu) {
                              setHoveredLevel2(subItem.title);
                              setHoveredLevel3(null);
                            } else {
                              setHoveredLevel2(null);
                              setHoveredLevel3(null);
                            }
                          }}
                        >
                          {subItem.title}
                          {subItem.hasSubSubmenu && <ChevronRightIcon className={styles.chevron} />}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {hoveredLevel2 && hoveredLevel1 && (
              <div className={styles.submenuColumn}>
                <div className={styles.menuSection}>
                  <h3 className={styles.sectionTitle}>Órgãos</h3>
                  <ul className={styles.menuList}>
                    {menuData[0].subitems
                      ?.find(item => item.title === hoveredLevel2)
                      ?.subSubitems?.map((subSubItem, subSubIndex) => (
                        <li key={subSubIndex} className={styles.menuItem}>
                          <a 
                            href="#" 
                            className={styles.menuLink}
                            onMouseEnter={() => {
                              if (subSubItem.hasSubSubSubmenu) {
                                setHoveredLevel3(subSubItem.title);
                              } else {
                                setHoveredLevel3(null);
                              }
                            }}
                          >
                            {subSubItem.title}
                            {subSubItem.hasSubSubSubmenu && <ChevronRightIcon className={styles.chevron} />}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            )}

            {hoveredLevel3 && hoveredLevel2 && hoveredLevel1 && (
              <div className={styles.submenuColumn}>
                <div className={styles.menuSection}>
                  <h3 className={styles.sectionTitle}>Estados</h3>
                  <ul className={styles.menuList}>
                    {menuData[0].subitems
                      ?.find(item => item.title === hoveredLevel2)
                      ?.subSubitems?.find(item => item.title === hoveredLevel3)
                      ?.subSubSubitems?.map((subSubSubItem, subSubSubIndex) => (
                        <li key={subSubSubIndex} className={styles.menuItem}>
                          <a href="#" className={styles.menuLink}>
                            {subSubSubItem.title}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
