import { useState } from "react";
import Menu from "../../componentes/Menu/Menu";
import Cabecalho from "../../componentes/Cabecalho/Cabecalho";
import Rodape from "../../componentes/Rodape/Rodape";
import styles from "./Contatos.module.css";


const Contatos = () => {
  const [enviado, setEnviado] = useState(false);

  const cartaEnviada = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <>
      <Menu />

      <Cabecalho titulo="Envie sua Coruja" />

      <main className={styles.contato}>

        <form onSubmit={cartaEnviada}>

          <input
            type="text"
            placeholder="Nome:"
          />

          <input
            type="email"
            placeholder="Email:"
          />

          <input
            type="text"
            placeholder="Escreva sua carta aqui:"
          />

          <button>
            Enviar Mensagem
          </button>

          {enviado && (
            <p className={styles.mensagem}>
              📩 Agradecemos seu contato. Sua carta será entregue para Alvo Dumbledore assim que a coruja mensageira retornar ao castelo
            </p>
          )}

        </form>

      </main>

      <Rodape />
    </>
  );
}

export default Contatos;