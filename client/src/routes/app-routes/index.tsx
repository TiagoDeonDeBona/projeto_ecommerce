import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout";
import { HomePage } from "@/pages/home";
import { ProductPage } from "@/pages/product-page";
import { CategoryPage } from "@/pages/category-page";
import { CartPage } from "@/pages/cart-page";
import { RequireAuth } from "@/components/require-auth";
import { AddressPage } from "@/pages/address-page";
import { DeliveryPage } from "@/pages/delivery-page";
import { PaymentPage } from "@/pages/payment-page";
import { ReviewPage } from "@/pages/review-page";
import { SuccessPage } from "@/pages/success-page";
import { OrdersPage } from "@/pages/orders-page";
import { SearchPage } from "@/pages/search-page";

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
        <Route path="search/:term" element={<SearchPage />} />

        
        {/* Rotas protegidas */}
        {/* Rotas Aninhadas */}
        <Route element={<RequireAuth />}>
          <Route path="/checkout/address" element={<AddressPage />} />
          <Route path="/checkout/delivery" element={<DeliveryPage />} />
          <Route path="/checkout/payment" element={<PaymentPage />} />
          <Route path="/checkout/review" element={<ReviewPage />} />
          <Route path="/checkout/success" element={<SuccessPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/addresses" element={<AddressPage checkout={false} />}/>
        </Route>

      </Route>

    </Routes>
  );
}