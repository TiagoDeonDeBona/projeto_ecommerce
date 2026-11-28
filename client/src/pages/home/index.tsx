import { Banners } from "@/components/banners";
import "./style.css"
import { CategorySection } from "@/components/category-section";
import { ProductSection } from "@/components/product-section";

export const HomePage = () => {
    return (
        <>
            <main className="content-home">
                <Banners />
                <CategorySection />
                <ProductSection />
            </main>
        </>
    );
};
