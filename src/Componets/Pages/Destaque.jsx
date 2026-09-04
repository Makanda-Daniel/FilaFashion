
import styles from "../estilos/desta.module.css"
import dsetaque1 from "../Img/dsetaque1.png"
import dsetaque2 from "../Img/dsetaque2.jpg"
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
                         <img src={dsetaque1} alt="" />
                    </div>
                    <p>
                        <h6>Mala da gucci</h6>
                        <button onClick={btwh}>saber mais</button>
                    </p>
                </div>

                <div className={styles.card}>
                    <div className={styles.fift}>
                         <img src={dsetaque2} alt="" />
                    </div>
                    <p>
                        <h6>Vestidos elegante</h6>
                        <button onClick={btwh}>saber mais</button>
                    </p>
                </div>
               
            </article>

           </section>

        </main>
    )
}

export default Destaque