import styles from "./Rodape.module.css"

const Rodape = () =>{
    return(
        
    <footer className={styles.rodape}>
      <p>Wizarding World Experience</p>
      <p>
        Desenvolvido por Isabele Frascarelli
      </p>
      <a href="https://github.com/isafrascarelli"
        target="_blank">github.com/isafrascarelli</a>

    </footer>
  );
}


export default Rodape;