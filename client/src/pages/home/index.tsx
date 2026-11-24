import { TopMenu } from "@/components/top-menu"; 
import { Footer } from "@/components/footer";
import { Banners } from "@/components/banners";
import "./style.css"
import { CategorySection } from "@/components/category-section";
import { ProductSection } from "@/components/product-section";

export const HomePage = () => {
  return (
        <>
            <TopMenu />
            <main className="content-home">
                <Banners />
                <CategorySection />
                <ProductSection />
            </main>
            <Footer />
        </>
    );
};
