import { Link, useNavigate } from "react-router-dom"
import { useCart } from "@/context/hooks/use-cart"
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
// ConfirmDialog componense responsavel por apresentar a janela deconfirmacao
// confirmDialog funcao responsavel por abrir e configurar a atela
import { useOutletContext } from "react-router-dom";
import { useAuth } from "@/context/hooks/use-auth";
import type { LayoutContextType } from "@/components/layout";
import { useEffect, useState } from "react";
import "./style.css"

export const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { authenticated, initializing } = useAuth(); // recuperanndo o estado da autenticacao
  const { openAuthDialog, authDialogVisible } = useOutletContext<LayoutContextType>();
  const [continueCheckout, setContinueCheckout] = useState(false);
  const navigate = useNavigate();

  // reduce serve para somar o acumulado dos elementos em um resultado
  // ele funciona semelhante ao SUMX do power bi
  const totalPrice = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  )

  const totalQuantity = cart.length;

  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  const handleClearCart = () => {
    confirmDialog({
      message: "Tem certeza de que deseja remover todos os produtos do carrinho?",
      header: "Confirmar remoção",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Remover todos",
      rejectLabel: "Cancelar",
      acceptClassName: "p-button-danger",
      accept: clearCart // funcao que vai executar
    });
  };

  const handleContinue = () => {
    if (initializing) return;

    if (authenticated) {
      navigate("/checkout/address");
    } else {
      setContinueCheckout(true);
      openAuthDialog("login");
    }
  };

  useEffect(() => {
    if (authenticated && continueCheckout) {
      setContinueCheckout(false);
      navigate("/checkout/address");
    } else if (!authDialogVisible && continueCheckout) {
      setContinueCheckout(false);
    }
  }, [authenticated, continueCheckout, authDialogVisible, navigate]);

  return (
    <main className="cart-page">

      <ConfirmDialog />

      <div className="cart-page-container">

        {/* Etapas da compra */}
        <div className="checkout-steps">

          {steps.map((step, index) => (
            <div
              key={step.label}
              className={`checkout-step ${index === 0 ? "active" : ""}`}
            >
              <i className={step.icon}></i>
              <span>{step.label}</span>
            </div>
          ))}

        </div>

        {cart.length === 0 ? (

          /* Carrinho vazio */
          <div className="cart-empty">

            <i className="pi pi-shopping-cart"></i>

            <h2>Seu carrinho está vazio</h2>

            <p>Explore nossa loja e encontre seus produtos favoritos.</p>

            <Link to="/">
              Continuar comprando
            </Link>

          </div>

        ) : (

          <div className="cart-page-layout">

            {/* Listagem dos produtos */}
            <section className="cart-products">

              <div className="cart-products-header">

                <h2>
                  <i className="pi pi-shopping-bag"></i>
                  Produtos
                </h2>

                <button
                  type="button"
                  className="cart-remove-all"
                  onClick={handleClearCart}
                >
                  Remover todos
                </button>

              </div>

              <p className="cart-seller">
                Vendido e entregue por: <strong>Katiau</strong>
              </p>

              {cart.map((item) => (

                <article
                  key={item.product.id}
                  className="cart-item"
                >

                  <Link to={`/products/${item.product.id}`}>

                    <img
                      className="cart-item-image"
                      src={item.product.imageUrl}
                      alt={item.product.name}
                    />

                  </Link>

                  <div className="cart-item-details">

                    <span>Katiau</span>

                    <Link
                      to={`/products/${item.product.id}`}
                      className="cart-item-name"
                    >
                      {item.product.name}
                    </Link>

                    <p>
                      Preço unitário:{" "}
                      {item.product.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                      })}
                    </p>

                  </div>

                  <div className="cart-item-quantity">

                    <button
                      type="button"
                      onClick={() => {
                        if (item.quantity === 1) {
                          removeFromCart(item.product.id);
                        } else {
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          );
                        }
                      }}
                    >
                      <i className={
                        item.quantity === 1
                          ? "pi pi-trash"
                          : "pi pi-minus"
                      }></i>
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(
                        item.product.id,
                        item.quantity + 1
                      )}
                    >
                      <i className="pi pi-plus"></i>
                    </button>

                  </div>

                  <div className="cart-item-price">

                    <span>Subtotal</span>

                    <strong>
                      {(item.product.price * item.quantity)
                        .toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL"
                        })}
                    </strong>

                  </div>

                </article>

              ))}

            </section>

            {/* Área lateral */}
            <aside className="cart-sidebar">

              {/* Resumo do pedido */}
              <section className="cart-summary">

                <h2>
                  <i className="pi pi-receipt"></i>
                  Resumo do pedido
                </h2>

                <div className="cart-summary-row">

                  <span>
                    Valor dos produtos ({totalQuantity})
                  </span>

                  <span>
                    {totalPrice.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL"
                    })}
                  </span>

                </div>

                <div className="cart-summary-divider"></div>

                <div className="cart-summary-total">

                  <span>Total:</span>

                  <strong>
                    {totalPrice.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL"
                    })}
                  </strong>

                </div>

              </section>

              {/* Botões de navegação */}
              <section className="cart-actions">

                <button
                  type="button"
                  className="cart-continue"
                  onClick={handleContinue}                >
                  Continuar
                </button>

                <Link to="/" className="cart-back">
                  Voltar para a loja
                </Link>

              </section>

            </aside>

          </div>

        )}

      </div>

    </main>
  );
}