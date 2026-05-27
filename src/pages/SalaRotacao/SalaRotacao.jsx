import Menu from "../../componentes/Menu/Menu";
import Cabecalho from "../../componentes/Cabecalho/Cabecalho";
import Rodape from "../../componentes/Rodape/Rodape";
import Card from "../../componentes/Card/Card";

import styles from "./SalaRotacao.module.css";

const SalaRotacao = () => {
  return (
    <>
      <Menu />

      <Cabecalho titulo="Atrações do Mundo Bruxo" />

      <main className={styles.cards}>

        <Card
          titulo="Tour por Hogwarts"
          descricao="Explore os corredores da maior escola de magia do mundo."
        />

        <Card
          titulo="Expresso de Hogwarts"
          descricao="Viaje pela Plataforma 9¾ rumo a uma aventura mágica."
        />

        <Card
          titulo="Defesa Contra as Artes das Trevas"
          descricao="Aprenda feitiços e técnicas de proteção mágica."
        />

      </main>

      <Rodape />
    </>
  );
}

export default SalaRotacao;