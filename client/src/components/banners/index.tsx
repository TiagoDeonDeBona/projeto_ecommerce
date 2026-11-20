import { Carousel } from "primereact/carousel"
import "./style.css"

// export permite usarmos esses componentes em outro arquivos como é o caso de lançar eles para a Home
// const Banners siginifica que estamos declarando essa constante que é uma arrow function
export const Banners = ()  => {
  
  // nao precisamos importar pois o vite ja disponibiliza
  // automaticamente os arquivos da pasta public para o navegador
  const banners = [
    "/assets/banner1.png",
    "/assets/banner2.png",
    "/assets/banner3.png",
    "/assets/banner4.png"
  ];

  // aqui vamos tratar imagem como string porque o vite
  // esta recebendo o caminho da imagem ou seja "../../assets/banner1.png"
  const bannerTemplate = (imagem: string) => {
    return (
      <img
        src={imagem} // aqui ele coloca a string no caso o caminho da imagem
        alt="Banner promocional da loja"
        className="banner-image" 
      />
    );
  };

  return (
    <section className="banners">
      <Carousel 
        value={banners} // informa quais dados ele vai exibir
        numVisible={2}
        numScroll={1}
        circular
        autoplayInterval={4000}
        showIndicators={false}
        itemTemplate={bannerTemplate} // informa qual funcao que o carousel vai usar para renderizar cada item
        responsiveOptions={[
          {
            breakpoint: "900px",
            numVisible: 1,
            numScroll: 1
          }
        ]}
      />
    </section>
  )
}