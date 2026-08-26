import styles from "../estilos/cosme.module.css"
import { useCallback,useEffect } from "react"
import useEmblaCarousel from "embla-carousel-react"
function Cosme () {

        const imagenscosme = [
            "c13.jpg",
            "c3.jpg",
            "c10.jpg",
            "c14.jpg",
            "c11.jpg",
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
                    {imagenscosme.map((img,i)=>(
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

export default Cosme