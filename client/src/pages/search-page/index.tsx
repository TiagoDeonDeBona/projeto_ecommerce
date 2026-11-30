
import type { IProduct } from "@/commons/types";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductService from "@/services/product-service";
import { ProductCard } from "@/components/product-card";
import "@/pages/category-page/style.css";

export const SearchPage = () => {

  const { term } = useParams();

  const [products, setProducts] =
    useState<IProduct[] | null>(null);

  const [message, setMessage] = useState("");

  useEffect(() => {

    const loadProducts = async () => {

      try {

        const response = await ProductService.findAll();

        if (response.success && Array.isArray(response.data)) {

          setProducts(response.data as IProduct[]);

        } else {

          setMessage("Não foi possível carregar os produtos.");
          setProducts([]);

        }

      } catch {

        setMessage("Não foi possível carregar os produtos.");
        setProducts([]);

      }

    };

    loadProducts();

  }, []);

  const searchTerm = (term ?? "").toLowerCase();

  const filteredProducts = products?.filter(
    product => product.name.toLowerCase().includes(searchTerm)
  ) ?? [];

  return (
    <main className="category-page">

      <div className="category-page-container">

        <Link
          to="/"
          className="category-page-back"
        >
          <i className="pi pi-arrow-left"></i>
          Voltar para a loja
        </Link>

        <header className="category-page-header">

          <h1>
            <i className="pi pi-search"></i>
            Resultados para "{term}"
          </h1>

          {products !== null && !message && (
            <p>
              {filteredProducts.length} produtos encontrados
            </p>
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

        ) : filteredProducts.length === 0 ? (

          <p className="category-page-message">
            Nenhum produto encontrado para "{term}".
          </p>

        ) : (

          <div className="category-products-grid">

            {filteredProducts.map((product) => (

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
