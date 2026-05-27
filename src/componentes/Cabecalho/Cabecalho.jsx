import styles from "./Cabecalho.module.css"

const Cabecalho = ({titulo}) =>{
    return(
        <header className={styles.cabecalho}>
            <h1>{titulo}</h1>
        </header>
    );
}

export default Cabecalho;