import { Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/home";
import { ProductPage } from "@/pages/product-page";
import { CategoryPage } from "@/pages/category-page";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="products/:id" element={<ProductPage />} />
      <Route path="category/:id" element={<CategoryPage />} />
      {/* protected routes }
      <Route element={<RequireAuth />}>
      </Route> */}
    </Routes>
  );
}