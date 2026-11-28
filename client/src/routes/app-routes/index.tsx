import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout";
import { HomePage } from "@/pages/home";
import { ProductPage } from "@/pages/product-page";
import { CategoryPage } from "@/pages/category-page";
import { CartPage } from "@/pages/cart-page";
import { RequireAuth } from "@/components/require-auth";
import { AddressPage } from "@/pages/address-page";

// aqui todas as rotas que estiverem dentro do element layout vai usar o layout como padrao de visual
export function AppRoutes() {
  return (
    <Routes>

      <Route element={<Layout />}>

        {/* Rotas públicas */}

        <Route path="/" element={<HomePage />} />
        <Route path="products/:id" element={<ProductPage />} />
        <Route path="category/:id" element={<CategoryPage />} />
        <Route path="/cart" element={<CartPage />} />

        {/* Rotas protegidas */}
        <Route element={<RequireAuth />}>
          <Route path="/checkout/address" element={<AddressPage />}/>
        </Route>

      </Route>

    </Routes>
  );
}