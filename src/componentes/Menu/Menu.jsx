import { Link } from "react-router-dom";
import styles from "./Menu.module.css";
import hogwarts from "../../assets/hogwarts.jpg";

const Menu = () =>{
    return(
        <nav className={styles.menu}>
            <div className={styles.logoArea}>
                <img src={hogwarts} alt="brasão" />
                <h2>⚡ Wizarding World</h2>
            </div>

            <div className={styles.links}>
                <Link to="/">
                    Home
                </Link>

                <Link to="/sala-rotacao">
                    Sala de Rotação
                </Link>

                <Link to="/contatos">
                    Contatos
                </Link>
            </div>
        </nav>
    );
}

export default Menu;