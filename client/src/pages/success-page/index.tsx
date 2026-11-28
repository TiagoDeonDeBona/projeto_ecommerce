
import { Link, Navigate, useLocation } from "react-router-dom";
import "@/pages/cart-page/style.css";
import "./style.css";

export const SuccessPage = () => {

  const location = useLocation();

  if (!location.state?.pedidoConcluido) {
    return <Navigate to="/" replace />;
  }

  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  return (
    <main className="cart-page success-page">

      <div className="cart-page-container">

        <div className="checkout-steps">

          {steps.map((step) => (

            <div
              key={step.label}
              className="checkout-step active"
            >
              <i className={step.icon}></i>
              <span>{step.label}</span>
            </div>

          ))}

        </div>

        <section className="success-panel">

          <i className="pi pi-check-circle success-icon"></i>

          <h1>Pedido realizado com sucesso!</h1>

          <h3>Obrigado por comprar na Katiau!</h3>

          <p>
            Seu pedido foi registrado em nosso sistema.
          </p>

          <div className="success-actions">

            <Link
              to="/orders"
              className="cart-continue success-button"
            >
              Meus pedidos
            </Link>

            <Link
              to="/"
              className="cart-back"
            >
              Continuar comprando
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
};
