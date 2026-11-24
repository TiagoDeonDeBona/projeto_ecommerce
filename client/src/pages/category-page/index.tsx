
import type { IProduct } from "@/commons/types";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductService from "@/services/product-service";
import { ProductCard } from "@/components/product-card";
import "./style.css";

export const CategoryPage = () => {
  const { id } = useParams();

  const [products, setProducts] = useState<IProduct[] | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {

    const loadProducts = async () => {
      setProducts(null);
      setMessage("");

      const categoryId = Number(id);

      if (!Number.isSafeInteger(categoryId) || categoryId <= 0) {
        setMessage("Categoria inválida.");
        setProducts([]);
        return;
      }

      const response = await ProductService.findAllProductsByCategoryId(categoryId);

      if (response.success && Array.isArray(response.data)) {
        setProducts(response.data as IProduct[]);
      } else {
        setMessage("Não foi possível carregar os produtos.");
        setProducts([]);
      }
    };

    loadProducts();

  }, [id]);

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
