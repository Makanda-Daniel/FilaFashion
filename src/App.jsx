import { useState, useRef } from "react"
import { IoMenu } from "react-icons/io5"
import Vestiario from "./Componets/Pages/Vestiario"
import Malas from "./Componets/Pages/Malas"
import Cosme from "./Componets/Pages/Cosme"
import Destaque from "./Componets/Pages/Destaque"
import Contacto from "./Componets/Pages/Contacto"
import Footer from "./Componets/Pages/Footer"
import Fila from "./Componets/Pages/Fila"
import Pessoa from "./Componets/Pages/Pessoa"
import { RiCoupon2Fill } from "react-icons/ri"
import { FcContacts } from "react-icons/fc"

function App() {

    const [est, setEst] = useState()
    const vestiario = useRef(null)
    const malas = useRef(null)
    const cosmetico = useRef(null)
    const artigo = useRef(null)
    const contacto = useRef(null)
    const colecao = useRef(null)
      
      const scrollp = (ref) => {
          ref.current.scrollIntoView({
              behavior: "smooth",
          })
  
        }

        const vest = () => {
          scrollp(vestiario)
          setEst(!est)
       }
        const ma = () => {
          scrollp(malas)
          setEst(!est)
       }
        const cosme = () => {
          scrollp(cosmetico)
          setEst(!est)
       }

        const cont = () => {
          scrollp(contacto)
          setEst(!est)
       }

       const cole = () =>{
        scrollp(colecao)
         
       }


  return (
    <>
      <header className="cabecalho">
        <div className="menu">
            <div className="semicab">
                  <div className="ico">fila<span>Fashion</span></div>
                  <div onClick={ ()=> setEst(!est)  }> <IoMenu/>  </div>
              </div>
              <div className= {est === true ? "mostra" :  "fecha" }>
                  <div onClick={vest}>
                  <span>Vestiário</span>   
                  </div>
                  <div onClick={ma}>Malas</div>
                  <div onClick={cosme}>Cosmeticos</div> 
                  <div onClick={cont}>Contacto
                    
                  </div>
              </div>
          </div><br />
          <div className="txt">
            <h1>Vista-se de <span>Confiança</span>.</h1>
            <h1>Vista-se de filaFashion.</h1>
            <p>
              Roupa, bolsa, cosméticos e piruca selecionados para quem não segue tendência - cria as suas.
            </p>
            <button onClick={cole}>Ver Coleção</button>
          </div>

      </header>
      <main>
            <section ref={colecao}>
              <h1 className="cole">Coleção</h1>
              
              <div ref={vestiario} >
                <Vestiario></Vestiario>
              </div>

              <div ref={malas}>
                <Malas></Malas>
              </div>
              <div  ref={cosmetico}>
                <Cosme></Cosme>
              </div>
            </section>

            <section>
              <div>
                <Destaque></Destaque>
              </div>
            </section>

            <div className="artigo">
                <Fila></Fila> 
            </div>

            <section>
              <Pessoa></Pessoa>
            </section>



            <section ref={contacto}>
              <Contacto></Contacto>
            </section>
    </main>

    <footer>
          <Footer></Footer>
    </footer>

      
    </>
  )
}

export default App
