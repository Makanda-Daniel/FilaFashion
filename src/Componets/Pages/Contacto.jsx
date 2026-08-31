import styles from "../estilos/cont.module.css"
function Contacto  () {
    
        const phone = "942242155"
        const btwh = () => {
 
        window.open(`https://wa.me/${phone}`, "_black")
    } 


  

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
                    <button onClick={btwh} >whatsapp</button>
                    </p>

                </div>
            </section>
        </main>
    )
}

export default Contacto