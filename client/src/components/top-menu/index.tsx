import { InputText } from "primereact/inputtext";
import "./style.css";
import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/hooks/use-cart";
import { useAuth } from "@/context/hooks/use-auth";
import type { AuthDialogMode } from "@/components/auth-dialog";
import { useRef } from "react";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";

interface TopMenuProps {
  openAuthDialog: (mode: AuthDialogMode) => void;
}

export const TopMenu = ({ openAuthDialog }: TopMenuProps) => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const { authenticated, authenticatedUser, handleLogout } = useAuth();


  const accountMenu = useRef<Menu>(null);

  const accountItems: MenuItem[] = [
    {
      label: "Meus pedidos",
      icon: "pi pi-box",
      command: () => navigate("/orders")
    },
    {
      label: "Meus endereços",
      icon: "pi pi-map-marker",
      command: () => navigate("/addresses")
    },
    {
      separator: true
    },
    {
      label: "Sair da conta",
      icon: "pi pi-sign-out",
      command: handleLogout
    }
  ];

  return (// aqui nao precisa do <> </> porque temos a classe header que vai ter tudo 
    <header className="top-menu">

      <div className="top-menu-conteudo">

        <Link to="/">
          <img className="logo-top-menu" src="/assets/logo-loja.png" alt="logomarca escrita katiau e um carro vermelho deslizando" />
        </Link>
        <div className="search-bar">
          <InputText placeholder="Busque na Katiau!" />
          <Button icon="pi pi-search" aria-label="Pesquisar" />
        </div>

        <div className="top-menu-account">

          <button
            type="button"
            className="account-icon"
            aria-label="Acessar minha conta"
            onClick={(event) => {
              if (!authenticated) {
                openAuthDialog("login");
              } else {
                accountMenu.current?.toggle(event);
              }
            }}
          >
            <i className="pi pi-user"></i>
          </button>

          <div className="account-links">

            {authenticated ? (
              <>
                <span>
                  Olá, {authenticatedUser?.username}!
                </span>

                <button
                  type="button"
                  onClick={(event) => accountMenu.current?.toggle(event)}
                >
                  Minha conta <i className="pi pi-angle-down"></i>
                </button>
              </>
            ) : (
              <>
                <span>
                  <button
                    type="button"
                    onClick={() => openAuthDialog("login")}
                  >
                    Entre
                  </button> ou
                </span>

                <button
                  type="button"
                  onClick={() => openAuthDialog("register")}
                >
                  Cadastre-se
                </button>
              </>
            )}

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

      <Menu
        model={accountItems}
        popup
        ref={accountMenu}
        className="account-menu"
      />
    </header>
  );
};
