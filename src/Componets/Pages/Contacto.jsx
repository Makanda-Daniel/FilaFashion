import styles from "../estilos/cont.module.css"
function Contacto  () {
    return(
        <main>
            <section>
                <div className={styles.cont}>
                    <h1>Vista se de confiança.</h1>
                    <p>
                        Roupa, acessório e beleza numa só marca.
                    </p>
                    <p>
                     <p>Entar em contacto</p>
                    <button className={styles.fb} >942242155</button><br />
                    <button>whatsapp</button>
                    </p>

                </div>
            </section>
        </main>
    )
}

export default Contacto