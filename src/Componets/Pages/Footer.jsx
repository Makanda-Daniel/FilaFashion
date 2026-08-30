import { FaFacebook, FaFacebookF, FaPhone, FaPhoneAlt, FaPhoneSlash, FaPhoneSquareAlt, FaWhatsapp, FaWhatsappSquare } from "react-icons/fa"
import styles from "../estilos/foot.module.css"
import { FaPhoneFlip, FaSquareFacebook } from "react-icons/fa6"

function Footer () {
    return(
        <footer>
            <article>
            <div>
                <h1 className={styles.ffa}>filaFashion</h1>
                <ul>
                     <li> <FaWhatsappSquare/> </li>
                    <li><FaSquareFacebook/></li>
                    <li><FaPhoneSquareAlt/></li>
                </ul>
            </div>

            <div className={styles.ama}>
                <ul className={styles.amazing}>
                    <li>Amazing :</li>
                    <li>whatsapp</li>
                    <li>facebook</li>
                    <li>925132789</li>
                </ul>
            </div>
            </article>




            <p>filaFashion 2026 - fornecida pela Amazing</p>
           

        </footer>

    )
}

export default Footer