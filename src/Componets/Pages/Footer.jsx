import styles from "../estilos/foot.module.css"

function Footer () {
    return(
        <footer>
            <article>
                            <div>
                <h1 className={styles.ffa}>filaFashion</h1>
                <ul>
                    <li>whatsapp</li>
                    <li>facebook</li>
                    <li>942242155</li>
                </ul>
            </div>

            <div>
                <h1>Amazing Academic</h1>
            <ul>
               
                <li>whatsapp</li>
                <li>facebook</li>
                <li>925132789</li>
            </ul>
            </div>

            </article>




            <p>filaFashion 2026 - desenvolvido pela Amazing</p>
           

        </footer>

    )
}

export default Footer