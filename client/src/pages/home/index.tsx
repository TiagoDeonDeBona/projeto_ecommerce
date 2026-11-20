import { TopMenu } from "@/components/top-menu"; 
import { Banners } from "@/components/banners";
import "./style.css"
import { CategorySection } from "@/components/category-section";

export const HomePage = () => {
  return (
        <body>
            <TopMenu />
            <main className="content-home">
                <Banners />
                <CategorySection />
            </main>
        </body>
    );
};