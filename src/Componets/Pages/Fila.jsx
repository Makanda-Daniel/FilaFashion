import { GiEnergyArrow, GiPadlock } from "react-icons/gi"
import styles from "../estilos/fila.module.css"
import { SlEnergy } from "react-icons/sl"
import { MdSecurity } from "react-icons/md"
function Fila () {

    return(
        <main>
            <div className={styles.ff}>
                <article className={styles.fila}>
                    <div> <SlEnergy/> </div>
                    <div>
                        <h3>Entrega rápida</h3>
                        <p>
                            Lógistica premium para que o seu luxo chegue às suas mãos sem demora. 
                        </p> 
                    </div> 
                </article>

                 <article className={styles.fila}>
                    <div> <MdSecurity/> </div>
                    <div>
                        <h3>Qualidade garantida</h3>
                        <p>
                            Materias selecionados e alfaiataria impecável em cada peça.filafashion
                        </p> 
                    </div> 
                </article>

                <article className={styles.fila}>
                    <div> <GiPadlock/> </div>
                    <div>
                        <h3>Pagamento direito</h3>
                        <p>
                            Transações encriptada e sigílo absoluto para a sua tranquilidade....
                        </p> 
                    </div> 
                </article>

           </div>
        </main>
    )
}

export default Fila