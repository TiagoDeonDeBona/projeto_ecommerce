
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCheckout } from "@/context/hooks/use-checkout";
import { useCart } from "@/context/hooks/use-cart";
import "@/pages/cart-page/style.css";
import "./style.css";

export const PaymentPage = () => {

  const { delivery, formaPagamento, setFormaPagamento } = useCheckout();

  const { cart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  if (delivery === null) {
    return <Navigate to="/checkout/address" replace />;
  }

  const { valorFrete } = delivery;

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  const totalQuantity = cart.length;

  const totalPedido = totalPrice + valorFrete;

  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  // opcoes de pagamento
  const paymentOptions = [
    {
      value: "PIX",
      label: "Pix",
      icon: "pi pi-qrcode",
      description: "Pagamento via Pix."
    },
    {
      value: "BOLETO",
      label: "Boleto bancário",
      icon: "pi pi-barcode",
      description: "Pagamento via boleto bancário."
    },
    {
      value: "CARTAO_CREDITO",
      label: "Cartão de crédito",
      icon: "pi pi-credit-card",
      description: "Pagamento via cartão de crédito."
    }
  ];

  return (
    <main className="cart-page payment-page">

      <div className="cart-page-container">

        {/* Etapas da compra */}

        <div className="checkout-steps">

          {steps.map((step, index) => (
            <div
              key={step.label}
              className={`checkout-step ${index <= 3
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

          {/* Formas de pagamento */}

          <section className="payment-panel">

            <h2>
              <i className="pi pi-credit-card"></i>
              Forma de pagamento
            </h2>

            <p className="payment-description">
              Selecione como deseja pagar seu pedido:
            </p>

            <div className="payment-list">

              {paymentOptions.map((option) => (

                <label
                  key={option.value}
                  className={`payment-card ${formaPagamento === option.value
                      ? "selected"
                      : ""
                    }`}
                >

                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={
                      formaPagamento === option.value
                    }
                    onChange={() =>
                      setFormaPagamento(option.value)
                    }
                  />

                  <i className={option.icon}></i>

                  <div className="payment-info">

                    <strong>
                      {option.label}
                    </strong>

                    <span>
                      {option.description}
                    </span>

                  </div>

                </label>

              ))}

            </div>

            <p className="payment-notice">
              Pagamento simulado para fins acadêmicos.
            </p>

          </section>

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

              <div className="cart-summary-row payment-shipping">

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
                onClick={() => navigate("/checkout/review")}
              >
                Continuar
              </button>

              <Link
                to="/checkout/delivery"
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
