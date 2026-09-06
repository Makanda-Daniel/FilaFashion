import styles from "../estilos/mala.module.css"
import { useCallback,useEffect } from "react"
import useEmblaCarousel from "embla-carousel-react"
function Malas () {
        const imagensmala = [
            "bolsa1.webp",
            "bolsa2.webp",
            "bolsa3.webp",
            "bolsa4.webp",
            "bolsa5.webp",
            "bolsa6.webp"
            
        ]
    
        const [emblaRef, emblaApi] = useEmblaCarousel({loop:true, align:"start"})
    
        const scrollNext = useCallback(()=>{
            if (!emblaApi) return
            if (emblaApi.selectedScrollSnap()== emblaApi.scrollSnapList().length -1) {
                emblaApi.scrollTo(0)  
            } else {
                emblaApi.scrollNext()
            }
             
        }, [emblaApi] )
    
        useEffect(() =>{
            if (!emblaApi) return 
    
            const autoplay = setInterval(() => {
                scrollNext()
                
            }, 2000);
    
           return() => clearInterval(autoplay)
       
        }, [emblaApi, scrollNext] )
    return(
        <main>
           <section>
            <div className={styles.h}>
            <div className={styles.v} ref={emblaRef} >
                <div>
                    {imagensmala.map((img,i)=>(
                        <div className={styles.card} key={i}>
                            <img src={img} alt={ `Imagem ${i + 1}` }  />

                        </div>
                    ))}

                </div>     
            </div>

            </div>
                     </section>
        </main>
    )
}

export default Malas