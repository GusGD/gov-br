import { MainTemplate } from "../../templates/MainTemplate";
import { ServiceCard } from "../../components/ServiceCard";
import styles from "./styles.module.css";

const serviceItems = [
  {
    title: "Sistemas Atendidos",
    description:
      "Para facilitar a sua busca, liste aqui com informações sobre os sistemas atendidos pelo Suporte Web.",
  },
  {
    title: "Consultas",
    description:
      "Lembramos: Não use este filtro para herdeiro e liberá-lo! Neste caso, use o filtro para herdeiro e liberá-lo!",
  },
  {
    title: "Suporte",
    description:
      "Caso não se encontre nesta lista solicitações e aos problemas, utilize este espaço e materiais e seu questionamento para que nossos peritos possam ajudá-lo.",
  },
];

export function Home(): JSX.Element {
  return (
    <MainTemplate>
      <div className={styles.content}>
        <div className={styles.imageSection}>
          <img
            className={styles.supportImage}
            alt="Support mascot"
            src="/image-2.png"
          />
        </div>

    
          
          <div className={styles.serviceCards}>
            {serviceItems.map((item, index) => (
              <ServiceCard
                key={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        
      </div>
    </MainTemplate>
  );
}
