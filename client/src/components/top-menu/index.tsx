import { InputText } from "primereact/inputtext";
import "./style.css";
import { Button } from "primereact/button";
import { Link } from "react-router-dom";
import { useCart } from "@/context/hooks/use-cart";

export const TopMenu = () => {
  const { cart } = useCart();

  return (// aqui nao precisa do <> </> porque temos a classe header que vai ter tudo 
    <header className="top-menu">

      <div className="top-menu-conteudo">

        <Link to="/">
          <img className="logo-top-menu" src="assets/logo-loja.png" alt="logomarca escrita katiau e um carro vermelho deslizando" />
        </Link>
        <div className="search-bar">
          <InputText placeholder="Busque na Katiau!" />
          <Button icon="pi pi-search" aria-label="Pesquisar" />
        </div>

        <div className="top-menu-account">

          <span className="account-icon">
            <i className="pi pi-user"></i>
          </span>

          <div className="account-links">
            <span>
              <Link to="#">Entre </Link> ou
            </span>

            <Link to="#"> Cadastre-se</Link>
          </div>

        </div>

        <Link to="#" className="top-menu-icon" aria-label="Atendimento">
          <i className="pi pi-headphones"></i>
        </Link>

        <Link
          to="/cart"
          className="top-menu-icon top-menu-cart"
          aria-label="Carrinho de compras"
        >
          <i className="pi pi-shopping-cart"></i>

          {cart.length > 0 && (
            <span className="top-menu-cart-count">
              {cart.length}
            </span>
          )}
        </Link>

      </div>

    </header>
  );
};
