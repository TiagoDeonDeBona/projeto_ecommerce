import { InputText } from "primereact/inputtext";
import "./style.css";
import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/hooks/use-cart";
import { useAuth } from "@/context/hooks/use-auth";
import type { AuthDialogMode } from "@/components/auth-dialog";
import { useRef, useState } from "react";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";

// aqui vamos estar criado a interface que nosso topMenu vai receber de parametro
// que vem do layout e serve para abrir login ou cadastro
interface TopMenuProps {
  openAuthDialog: (mode: AuthDialogMode) => void;
}


export const TopMenu = ({ openAuthDialog }: TopMenuProps) => {
  // recuperamos o nosso carinho
  const { cart } = useCart();
  // funcao nativa do react  para navegar entre as paginas
  const navigate = useNavigate();
  // metodos de autentiacao vindo do nosso AuthContext 
  const { authenticated, authenticatedUser, handleLogout } = useAuth();
  // criacao da variavel que vai armazenar a nossa pesquisa
  const [search, setSearch] = useState("");

  // aqui estamos impedindo que o usuário realize uma pesquisa vazia ou contendo somente espaços
  const handleSearch = () => {
    if (!search.trim()) {
      return;
    }
    // aqui o encodeURIComponent é uma funcao nativa do JS que codifica caracteres especiais para que possam ser enviados de maneira correta omo parte de uma url
    // "Mouse & Teclado" vira Mouse%20%26%20Teclado
    navigate(`/search/${encodeURIComponent(search.trim())}`);
  };

  // aqui estamos seguindo mesmo raciocinio do toast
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
        <form
          className="search-bar"
          onSubmit={(event) => {
            event.preventDefault(); // como o padrao de um formulario é realizar a submissao automaticamente que provoca em uma navegaca ou carregameto da pagina aqui estamos impedindo esse comportamento padrao
            handleSearch(); // quem vaicontrolar esse envio é esse malandro aqui que definimos la encima
          }}
        >

          <InputText
            placeholder="Busque na Katiau!"
            aria-label="Pesquisar produtos"
            value={search} // determina o valor do campo apresentado
            onChange={(event) => setSearch(event.target.value)} // atualiza nosso estado conforme o usuario digita
          />

          <Button
            type="submit"
            icon="pi pi-search"
            aria-label="Pesquisar"
          />

        </form>

        <div className="top-menu-account">

          <button
            type="button"
            className="account-icon"
            aria-label="Acessar minha conta"
            onClick={(event) => {
              if (!authenticated) {
                openAuthDialog("login"); // aqui caso estiver autenticado abrimos o modal de login
              } else {
                accountMenu.current?.toggle(event);// caso estiver abrimos ou fechamos o menu da conta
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
