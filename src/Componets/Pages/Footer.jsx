import { FaFacebook, FaFacebookF, FaPhone, FaPhoneAlt, FaPhoneSlash, FaPhoneSquareAlt, FaWhatsapp, FaWhatsappSquare } from "react-icons/fa"
import styles from "../estilos/foot.module.css"
import { FaPhoneFlip, FaSquareFacebook } from "react-icons/fa6"

function Footer () {

        const fone = "942242155"
    const btwh = () => {
        window.open(`https://wa.me/${fone}`,"_black")
    }

        const phone = "925132789"
    const wh = () => {
        window.open(`https://wa.me/${phone}`,"_black")
    }
    return(
        <footer>
            <article>
            <div>
                fila<span>Fashion</span>
                <ul className={styles.redes}>
                    <li><FaSquareFacebook/></li>
                    <li onClick={btwh}> <FaWhatsappSquare/> </li>
                    <li><FaPhoneSquareAlt/></li>
                </ul>
            </div>

            <div className={styles.ama}>
                <ul className={styles.amazing}>
                    <li>Ryze IT :</li>
                    <li onClick={wh}>whatsapp / facebook / 925132789</li>
                </ul>
            </div>
            </article>




            <p>filaFashion 2026 - fornecida pela Ryze</p>
           

        </footer>

    )
}

export default Footer