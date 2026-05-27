import Menu from "../../componentes/Menu/Menu";
import Cabecalho from "../../componentes/Cabecalho/Cabecalho";
import Rodape from "../../componentes/Rodape/Rodape";
import styles from "./Home.module.css";
import escola from "../../assets/escola.jpg";

export default function Home() {
  return (
    <>
      <Menu />

      <Cabecalho titulo="Explore o Mundo Bruxo" />

      <main className={styles.home}>

        <img
          src={escola}
          alt="Hogwarts"
        />

        <div>

          <h2>
            Bem-vindo à Wizarding World Experience
          </h2>

          <p>
            A Wizarding World Experience oferece
            experiências mágicas inspiradas no
            universo de Harry Potter.
          </p>

          <p>
            Conheça castelos, criaturas mágicas,
            artefatos lendários e embarque em
            aventuras inesquecíveis pelo mundo
            bruxo.
          </p>

        </div>

      </main>

      <Rodape />
    </>
  );
}