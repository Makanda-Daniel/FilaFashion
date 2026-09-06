
import styles from "../estilos/desta.module.css"
import destaque1 from "../Img/destaque1.webp"
import destaque2 from "../Img/destaque2.webp"
function Destaque () {

    const phone = "942242155"
    const btwh = () => {
        window.open(`https://wa.me/${phone}`,"_black")
    }
    return(
        <main>
           <section className={styles.dest}>
            <h1>Destaque</h1>
            <article className={styles.destaque}>
                <div className={styles.card}>
                    <div className={styles.fift}>
                         <img src={destaque1} alt="" />
                    </div>
                    <p>
                        <h6>Mala</h6>
                        <button onClick={btwh}>saber mais</button>
                    </p>
                </div>

                <div className={styles.card}>
                    <div className={styles.fift}>
                         <img src={destaque2} alt="" />
                    </div>
                    <p>
                        <h6>Pirucas</h6>
                        <button onClick={btwh}>saber mais</button>
                    </p>
                </div>
               
            </article>

           </section>

        </main>
    )
}

export default Destaque