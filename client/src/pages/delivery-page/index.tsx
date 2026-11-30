
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCheckout } from "@/context/hooks/use-checkout";
import { useCart } from "@/context/hooks/use-cart";
import "@/pages/cart-page/style.css";
import "./style.css";

export const DeliveryPage = () => {

  const { delivery } = useCheckout();
  const { cart } = useCart();
  const navigate = useNavigate();

  // caso meu carrinho nao tiver itens eu volto para aba de carrinhos
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  // caso nao tiver selecionado volto para etapa de endereço
  if (delivery === null) {
    return <Navigate to="/checkout/address" replace />;
  }

  // desestruturo pegando endereço e valor de frete
  const { address, valorFrete } = delivery;

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  ); // preco total do carrinho

  const totalQuantity = cart.length; // qtd de produtos distintos

  const totalPedido = totalPrice + valorFrete; // falor final

  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  return (
    <main className="cart-page delivery-page">

      <div className="cart-page-container">

        {/* Etapas da compra */}

        <div className="checkout-steps">

          {steps.map((step, index) => (
            <div
              key={step.label}
              className={`checkout-step ${index <= 2
                ? "active"
                : ""
                }`}
            >
              <i className={step.icon}></i>
              <span>{step.label}</span>
            </div>
          ))}

        </div>

        <div className="cart-page-layout">

          <div className="delivery-content">

            {/* Endereço de entrega */}

            <section className="delivery-panel">

              <h2>
                <i className="pi pi-map-marker"></i>
                Endereço de entrega
              </h2>

              <div className="delivery-address">

                <strong>
                  {address.nome_recebimento}
                </strong>

                <p>
                  {address.rua}, {address.numero}
                  {" - "}{address.complemento}
                </p>

                <p>
                  {address.cidade} - {address.uf}
                </p>

                <p>CEP: {address.cep}</p>

                <p>
                  Telefone: {address.telefone_contato}
                </p>

              </div>

              <Link
                to="/checkout/address"
                className="delivery-change-address"
              >
                Alterar endereço
              </Link>

            </section>

            {/* Forma de entrega */}

            <section className="delivery-panel">

              <h2>
                <i className="pi pi-truck"></i>
                Forma de entrega
              </h2>

              <div className="delivery-option">

                <i className="pi pi-check-circle"></i>

                <div className="delivery-option-info">

                  <strong>Entrega padrão</strong>

                  <span>
                    Entrega no endereço selecionado
                  </span>

                </div>

                <strong className="delivery-price">
                  {valorFrete.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </strong>

              </div>

            </section>

          </div>

          {/* Área lateral */}

          <aside className="cart-sidebar">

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

              <div className="cart-summary-row delivery-shipping">

                <span>Frete:</span>

                <span>
                  {valorFrete.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </span>

              </div>

              <div className="cart-summary-divider"></div>

              <div className="cart-summary-total">

                <span>Total:</span>

                <strong>
                  {totalPedido.toLocaleString("pt-BR", {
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
                onClick={() => navigate("/checkout/payment")}
              >
                Continuar
              </button>

              <Link
                to="/checkout/address"
                className="cart-back"
              >
                Voltar
              </Link>

            </section>

          </aside>

        </div>

      </div>

    </main>
  );
};
