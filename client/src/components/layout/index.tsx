import { Outlet } from "react-router-dom";
import { TopMenu } from "@/components/top-menu";
import { Footer } from "@/components/footer";

// aqui basicamente o topmenu é meu componente do header
// footer meu componente no fim da pagina 
//outlet ele identifica qual pagina vamos mostrar atraves da rota e insere sempre o conteudo daquela roda no lugar desse Outlet

export const Layout = () => {
    return (
        <>
            <TopMenu /> 
            <Outlet />
            <Footer />
        </>
    );
};