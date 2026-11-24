import type { IProduct } from "@/commons/types"
import "./style.css"
import { Link } from "react-router-dom";

/* 
  aqui vamos estar fazendo um contrato para dizer que esse ProductCardsProps
  para o ProductCards saber quais propriedades o componente espera receber
*/
interface ProductCardProps {
  product: IProduct;
}

/* 
  é a mesma coisa de fazer 
  export const ProductCard = (props: ProductCardProps) => {
      const product = props.product;
      .
      .
      .
  };

*/

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <article className="product-card">
        <img src={product.imageUrl} alt={product.name} />
        <h3>{product.name}</h3>

        <span> {/* forma de fazer retornar pt br com R$ product.price ficava em formato de ponto*/}
          {product.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </span>
      </article>
    </Link>
  );
};