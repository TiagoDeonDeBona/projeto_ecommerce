import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductService from "@/services/product-service";
import type { IProduct } from "@/commons/types";
import './style.css'

export const ProductPage = () => {
  // useParams serve para identificar qual produto eu to clicando
  // no meu routes eu defini <Route path="products/:id" element={<ProductPage />} />
  // e no meu ProductCard quando eu faço <Link to={`/products/${product.id}`} className="product-card-link">
  // eu estou dizendo que quando eu clicar nesse cards eu quero ser referenciado para rota que pega o id do produto
  // e para eu trazer esse id do produto eu tenho que criar essa variavel que vai receber o id clicado no product page
  const { id } = useParams();
  // aqui vamos dizer para o useState que ele vai receber produtos ou valores null
  // começa como null porque na home nao receberemos nenhum produto filtrado
  const [product, setProduct] = useState<IProduct | null>(null);
  const [message, setMessage] = useState("Carregando produto...");

  useEffect(() => {

    const loadProducts = async () => {
      // ambos aqui tem função de limpar o produto anterior exemplo fui na pagina product/999 vai dizer que nao existe
      // assim eu seto o produto como nulo novamente e carregando o produto para quando carregar o proximo nao ter informacao do anterior
      setProduct(null);
      setMessage("Carregando produto...");
      const productId = Number(id);

      if (!Number.isSafeInteger(productId) || productId <= 0) {
        setMessage("ID de produto inválido.");
        return;
      }
      const response = await ProductService.findById(productId);

      if (response.status === 204) {
        setMessage("Produto não encontrado.")
      } else if (response.success && response.data) {
        setProduct(response.data as IProduct);
      } else {
        setMessage("Não foi possível carregar o produto.")
      }

    };
    loadProducts();
  }, [id])

  return (
    <div className="product-page">

      <div className="product-page-container">

        <Link to="/" className="product-page-back">
          <i className="pi pi-arrow-left"></i>
          Voltar para a loja
        </Link>

        {product ? (

          <div className="product-page-layout">

            {/* Lado esquerdo e central */}
            <article className="product-page-overview">

              {/* Imagem principal */}
              <div className="product-page-image">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                />
              </div>

              {/* Informações do produto */}
              <div className="product-page-details">

                <span className="product-page-brand">
                  KATIAU
                </span>

                <h1>{product.name}</h1>

                <p className="product-page-seller">
                  Vendido e entregue por:
                  <strong> Katiau</strong>
                </p>

                <h2>Sobre o produto</h2>

                <ul className="product-page-features">
                  {product.description
                    .split("\n")
                    .filter(item => item.trim() !== "")
                    .map((item, index) => {

                      const separator = item.indexOf(":");

                      return (
                        <li key={index}>
                          {separator >= 0 ? (
                            <>
                              <strong>
                                {item.slice(0, separator)}:
                              </strong>
                              {item.slice(separator + 1)}
                            </>
                          ) : (
                            item
                          )}
                        </li>
                      );
                    })}
                </ul>

              </div>

            </article>

            {/* Área de compra */}
            <aside className="product-page-purchase">

              <div className="purchase-header">
                <span>Valor do produto</span>
                <span className="purchase-available">
                  Katiau
                </span>
              </div>

              <strong className="purchase-price">
                {product.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })}
              </strong>

              <div className="purchase-divider"></div>

              {/* CEP ilustrativo */}
              <div className="purchase-shipping">

                <label htmlFor="shipping-cep">
                  <i className="pi pi-truck"></i>
                  Consultar frete e entrega
                </label>

                <div className="purchase-cep">
                  <input
                    id="shipping-cep"
                    type="text"
                    inputMode="numeric"
                    placeholder="Digite seu CEP"
                    maxLength={9}
                  />

                  <button type="button" disabled>
                    Calcular
                  </button>
                </div>

                <small>
                  Consulta de frete disponível em breve.
                </small>

              </div>

              {/* Botões preparados para o carrinho */}
              <div className="purchase-actions">

                <button
                  type="button"
                  className="purchase-buy"
                  disabled
                >
                  <i className="pi pi-shopping-bag"></i>
                  Comprar agora
                </button>

                <button
                  type="button"
                  className="purchase-cart"
                  disabled
                >
                  <i className="pi pi-shopping-cart"></i>
                  Adicionar ao carrinho
                </button>

              </div>

              <p className="purchase-note">
                Funcionalidades de compra em desenvolvimento.
              </p>

            </aside>

          </div>

        ) : (
          <p className="product-page-message" role="status">
            {message}
          </p>
        )}

      </div>

    </div>
  );
};  