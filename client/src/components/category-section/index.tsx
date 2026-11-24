import { useEffect, useState } from "react";
import CategoryService from "@/services/category-service"
import type { ICategory } from "@/commons/types";
import { Carousel } from "primereact/carousel"
import "./style.css"
import { Link } from "react-router-dom";

export const CategorySection = () => {
  /*
  useState é utilizado para guardar uma informação que pode mudar durante a execução
  ele é bem semelhante a uma variavel so que para objetos
  categories contem o valor atual da lista de categorias
  setCategories é a função que usamos para atualizar essa lista
  useState<ICategory[]>([])
  estamos dizendo que vamos armazenar um estado
  de um array de objetos do tipo ICategory tipo abaixo.
  [
    { id: 1, name: "Games", iconUrl: "/assets/categories/games.svg" },
    { id: 2, name: "SSD", iconUrl: "/assets/categories/ssd.svg" }
  ]
  já o ([]) é o valor inicial do estado
  */
  const [categories, setCategories] = useState<ICategory[]>([]);

  /*
  useEffect permite executar a busca de dados depois da renderização do componente React, com o array [] essa busca é iniciada quando o componente é montado
  sem precisar repetira a cada renderizacao
  */
  useEffect(() => {

    // criamos a funcao de carregar categorias
    // como é assyncrona retorna uma promisse
    const loadCategories = async () => {

      // aguardar o resultado vir do service
      const response = await CategoryService.findAll();


      /*
        {
            status: 200,
            success: true,
            message: "Lista de categorias carregada com sucesso!",
            data: [
                {
                    id: 1,
                    name: "Games",
                    iconUrl: "/assets/categories/games.svg"
                }
            ]
        }
       
     aqui estamos validando se o response.sucess = true
     e se o meu response.data realmente é um array de objetos
     
     Array.isArray([]);                  // true
      Array.isArray(["Games", "SSD"]);    // true
      Array.isArray({ name: "Games" });   // false
      Array.isArray("Games");             // false
      Array.isArray(null);                // false
     */
      if (response.success && Array.isArray(response.data)) {
        setCategories(response.data as ICategory[]) // caso for atualizamos nosso useState que vai receber a lista de categoria que retornou da API
      } // ela é responsavel por mudar mudar o estado fazendo o reacate agendar uma nova renderizacao

    };

    loadCategories(); // como eu declarei antes a funcao agora eu preciso carregar e chamar ela 
  }, []) // esse é o famoso array de dependencias c

  const categoryTemplate = (category: ICategory) => {
    return (
      <Link to={`/category/${category.id}`}>
        <div className="category-item">
          <img src={category.iconUrl} alt={category.name} />
          <span>{category.name}</span>
        </div>
      </Link>
    )
  }

  return (
    <section className="category-section">
      <Carousel
        value={categories} // informa quais dados ele vai exibir
        numVisible={6}
        numScroll={1}
        circular
        showIndicators={false}
        itemTemplate={categoryTemplate} // informa qual funcao que o carousel vai usar para renderizar cada item
        responsiveOptions={[
          {
            breakpoint: "1100px",
            numVisible: 4,
            numScroll: 1
          },
          {
            breakpoint: "700px",
            numVisible: 2,
            numScroll: 1
          },
          {
            breakpoint: "450px",
            numVisible: 1,
            numScroll: 1
          }
        ]}
      />
    </section>
  )
}