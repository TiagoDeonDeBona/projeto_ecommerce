import { useEffect, useState } from "react";
import ProductService from "@/services/product-service";
import { ProductCard } from "../product-card";
import type { IProduct } from "@/commons/types"
import { Carousel } from "primereact/carousel"
import "./style.css"

export const ProductSection = () => {
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {

    const loadProducts = async () => {
      const response = await ProductService.findAll();

      if (response.success && Array.isArray(response.data)) {
        setProducts(response.data as IProduct[])
      }
    };

    loadProducts();
  }, [])

  // aqui vou passar o product template que tenho é a mesma forma que usamos
  // quando vamos lançar algo na home
  // porem aqui vamos passar o product do parametro como template
  const productTemplate = (product: IProduct) => {
    return <ProductCard product={product} />;
  }

  return (
    <section className="product-section">
      <h2 className="product-section-title">🔥 Recomendados para você</h2>

      <Carousel
        value={products}
        numVisible={6}
        numScroll={1}
        circular
        showIndicators={false}
        itemTemplate={productTemplate}
        responsiveOptions={[
          { breakpoint: "1200px", numVisible: 4, numScroll: 1 },
          { breakpoint: "900px", numVisible: 3, numScroll: 1 },
          { breakpoint: "600px", numVisible: 2, numScroll: 1 },
          { breakpoint: "420px", numVisible: 1, numScroll: 1 }
        ]}
      />
    </section>
  );
}