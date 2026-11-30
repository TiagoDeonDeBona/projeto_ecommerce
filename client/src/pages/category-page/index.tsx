
import type { IProduct } from "@/commons/types";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductService from "@/services/product-service";
import { ProductCard } from "@/components/product-card";
import "./style.css";

export const CategoryPage = () => {
  // aqui vamos recuperar o id que vai ser passado no approutes
  const { id } = useParams();

  const [products, setProducts] = useState<IProduct[] | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {

    const loadProducts = async () => {
      setProducts(null);
      setMessage("");

      // receber o id da categoria que vou filtrar
      const categoryId = Number(id);

      // valido se é numero inteiro ou se é maior = 0
      if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
        setMessage("Categoria inválida.");
        setProducts([]);
        return;
      }

      // faço a chamada para o backend trazer tudo que o produto esteja filtrado o categoryID
      const response = await ProductService.findAllProductsByCategoryId(categoryId);

      // caso o nosso IResponse retornar sucess e tiver o array de dados
      if (response.success && Array.isArray(response.data)) {
        setProducts(response.data as IProduct[]); // atribuimos aos Products o valor dosdados de resposta
      } else {
        setMessage("Não foi possível carregar os produtos.");
        setProducts([]);
      }
    };

    loadProducts(); // carrega o produto

  }, [id]); // so renderiza novamente caso mudar o ID da categoria

  const categoryName = products?.[0]?.category?.name ?? "Produtos da categoria";

  return (
    <main className="category-page">

      <div className="category-page-container">

        <Link to="/" className="category-page-back">
          <i className="pi pi-arrow-left"></i>
          Voltar para a loja
        </Link>

        <header className="category-page-header">
          <h1>
            <i className="pi pi-th-large"></i>
            {categoryName}
          </h1>

          {products && products.length > 0 && (
            <p>{products.length} produtos encontrados</p>
          )}
        </header>

        {products === null ? (
          <p className="category-page-message">
            Carregando produtos...
          </p>
        ) : message ? (
          <p className="category-page-message">
            {message}
          </p>
        ) : products.length === 0 ? (
          <p className="category-page-message">
            Nenhum produto encontrado nesta categoria.
          </p>
        ) : (
          <div className="category-products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>

    </main>
  );
};
