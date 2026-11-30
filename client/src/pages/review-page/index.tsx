
import { useRef, useState } from "react";
import { Toast } from "primereact/toast";
import type { IPedido } from "@/commons/types";
import PedidoService from "@/services/pedido-service";
import { Link, Navigate } from "react-router-dom";
import { useCheckout } from "@/context/hooks/use-checkout";
import { useCart } from "@/context/hooks/use-cart";
import "@/pages/cart-page/style.css";
import "@/pages/delivery-page/style.css";
import "./style.css";

export const ReviewPage = () => {

  const { delivery, formaPagamento, setDelivery, setFormaPagamento } = useCheckout();
  const { cart, clearCart } = useCart();
  const toast = useRef<Toast>(null);
  const [loadingPedido, setLoadingPedido] = useState(false);
  const [pedidoConcluido, setPedidoConcluido] = useState(false);

  // verificamos o pedido em caso de concluirmos o pedido e querermos voltar para essa pagina
  if (pedidoConcluido) {
    return (
      <Navigate
        to="/checkout/success"
        replace
        state={{ pedidoConcluido: true }}
      />
    );
  }

  // validacoes basicas
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  if (delivery === null) {
    return <Navigate to="/checkout/address" replace />;
  }

  if (!formaPagamento) {
    return <Navigate to="/checkout/payment" replace />;
  }

  const { address, valorFrete } = delivery;

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPedido = totalPrice + valorFrete;

  // apenas ajustando titulo
  const paymentLabel =
    formaPagamento === "PIX"
      ? "Pix"
      : formaPagamento === "BOLETO"
        ? "Boleto bancário"
        : "Cartão de crédito";

  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  // finalizando pedido
  const handleFinishOrder = async () => {

    // verifica caso meu pedido  esteja em progresso caso o usuario clique duas vezes e se meu endereço nao é undefined
    if (delivery.address.id === undefined || loadingPedido) {
      return;
    }

    // seto que estamos processando o pedido
    setLoadingPedido(true);

    // montamos o objeto de pedido 
    /*
      CartContext
          cart = [
      {
        product: {
          id: 10,
          name: "Mouse",
          price: 100
        },
        quantity: 2
      }
      ]
      
      CheckoutContext 
      delivery = {
        address: {
          id: 5
        },
        valorFrete: 15
      }

      formaPagamento = "PIX"
    */
    // montar como o banco vai aguardar
    const pedido: IPedido = {
      addressId: delivery.address.id,
      formaPagamento: formaPagamento,
      itemPedido: cart.map((item) => ({
        productId: item.product.id,
        quantidade: item.quantity
      }))
    };

    try {

      // mandamos para o backend salvar
      const response = await PedidoService.save(pedido);

      if (response.success) { // caso retornar sucess do iresponse

        setPedidoConcluido(true); // concluimos pedidos

        clearCart(); // limpa cart
        setDelivery(null); // limpa enderço e valor
        setFormaPagamento("");// limpa forma de pagamento

      } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível realizar o pedido.",
        life: 3000
      });

    }

  } catch {

    toast.current?.show({
      severity: "error",
      summary: "Erro",
      detail: "Não foi possível realizar o pedido.",
      life: 3000
    });

  } finally {

    setLoadingPedido(false);

  }
};


return (
  <main className="cart-page review-page">

    <Toast ref={toast} />

    <div className="cart-page-container">

      {/* Etapas da compra */}

      <div className="checkout-steps">

        {steps.map((step, index) => (
          <div
            key={step.label}
            className={`checkout-step ${index <= 4 ? "active" : ""
              }`}
          >
            <i className={step.icon}></i>
            <span>{step.label}</span>
          </div>
        ))}

      </div>

      <div className="cart-page-layout">

        <div className="review-content">

          {/* Produtos do pedido */}

          <section className="cart-products">

            <div className="cart-products-header">

              <h2>
                <i className="pi pi-shopping-bag"></i>
                Produtos do pedido
              </h2>

            </div>

            <p className="cart-seller">
              Vendido e entregue por: <strong>Katiau</strong>
            </p>

            {cart.map((item) => (

              <article
                key={item.product.id}
                className="cart-item review-item"
              >

                <img
                  className="cart-item-image"
                  src={item.product.imageUrl}
                  alt={item.product.name}
                />

                <div className="cart-item-details">

                  <span className="review-seller">
                    Katiau
                  </span>

                  <strong className="cart-item-name">
                    {item.product.name}
                  </strong>

                  <p>
                    Preço unitário:{" "}
                    {item.product.price.toLocaleString(
                      "pt-BR", {
                      style: "currency",
                      currency: "BRL"
                    }
                    )}
                  </p>

                  <p>
                    Quantidade: {item.quantity}
                  </p>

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

              <p>
                CEP: {address.cep}
              </p>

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

            <div className="review-information">

              <span>Entrega padrão</span>

              <strong>
                {valorFrete.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL"
                })}
              </strong>

            </div>

          </section>

          {/* Forma de pagamento */}

          <section className="delivery-panel">

            <h2>
              <i className="pi pi-credit-card"></i>
              Forma de pagamento
            </h2>

            <div className="review-information">

              <strong>{paymentLabel}</strong>

            </div>

            <Link
              to="/checkout/payment"
              className="delivery-change-address"
            >
              Alterar pagamento
            </Link>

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

            <div className="cart-summary-row review-shipping">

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
              disabled={loadingPedido}
              onClick={handleFinishOrder}
            >
              {loadingPedido
                ? "Finalizando pedido..."
                : "Finalizar pedido"
              }
            </button>

            <Link
              to="/checkout/payment"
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
