
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { IPedidoRealizado } from "@/commons/types";
import PedidoService from "@/services/pedido-service";
import "@/pages/cart-page/style.css";
import "./style.css";

export const OrdersPage = () => {

  const [pedidos, setPedidos] = useState<IPedidoRealizado[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {

    const loadPedidos = async () => {

      try {

        const response = await PedidoService.findAll();

        if (response.success && Array.isArray(response.data)) {

          setPedidos(response.data as IPedidoRealizado[]);

        } else {

          setMessage("Não foi possível carregar os pedidos.");

        }

      } catch {

        setMessage("Não foi possível carregar os pedidos.");

      } finally {

        setLoading(false);

      }

    };

    loadPedidos();

  }, []);

  return (
    <main className="cart-page orders-page">

      <div className="orders-container">

        <div className="orders-header">

          <h1>
            <i className="pi pi-box"></i>
            Meus pedidos
          </h1>

          <p>
            Confira os pedidos realizados na Katiau.
          </p>

        </div>

        {loading ? (

          <p>Carregando pedidos...</p>

        ) : message ? (

          <p>{message}</p>

        ) : pedidos.length === 0 ? (

          <div className="cart-empty">

            <i className="pi pi-box"></i>

            <h2>
              Você ainda não possui pedidos.
            </h2>

            <p>
              Confira nossos produtos e realize sua primeira compra.
            </p>

            <Link to="/">
              Ir para a loja
            </Link>

          </div>

        ) : (

          <div className="orders-list">

            {pedidos.map((pedido) => (

              <section
                key={pedido.id}
                className="cart-products order-card"
              >

                {/* Cabeçalho do pedido */}

                <div className="order-header">

                  <div>

                    <h2>
                      Pedido #{pedido.id}
                    </h2>

                    <span>
                      Realizado em{" "}
                      {new Date(pedido.dataPedido)
                        .toLocaleString("pt-BR")}
                    </span>

                  </div>

                  <span className="order-status">
                    <i className="pi pi-check-circle"></i>
                    Pedido realizado
                  </span>

                </div>

                {/* Produtos do pedido */}

                <div className="order-products">

                  {pedido.itemPedido.map((item) => (

                    <article
                      key={item.id}
                      className="cart-item order-item"
                    >

                      <img
                        className="cart-item-image"
                        src={item.imageUrl}
                        alt={item.productName}
                      />

                      <div className="cart-item-details">

                        <strong className="cart-item-name">
                          {item.productName}
                        </strong>

                        <p>
                          Quantidade: {item.quantidade}
                        </p>

                        <p>
                          Preço unitário:{" "}
                          {item.precoUnitario.toLocaleString(
                            "pt-BR", {
                            style: "currency",
                            currency: "BRL"
                          }
                          )}
                        </p>

                      </div>

                      <div className="cart-item-price">

                        <span>Subtotal</span>

                        <strong>
                          {(item.precoUnitario * item.quantidade)
                            .toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL"
                            })}
                        </strong>

                      </div>

                    </article>

                  ))}

                </div>

                {/* Informações do pedido */}

                <div className="order-information">

                  <div className="order-address">

                    <h3>
                      <i className="pi pi-map-marker"></i>
                      Endereço de entrega
                    </h3>

                    <strong>
                      {pedido.enderecoPedido.nome_recebimento}
                    </strong>

                    <p>
                      {pedido.enderecoPedido.rua},
                      {" "}{pedido.enderecoPedido.numero}
                      {" - "}{pedido.enderecoPedido.complemento}
                    </p>

                    <p>
                      {pedido.enderecoPedido.cidade}
                      {" - "}{pedido.enderecoPedido.uf}
                    </p>

                    <p>
                      CEP: {pedido.enderecoPedido.cep}
                    </p>

                  </div>

                  <div className="order-payment">

                    <h3>
                      <i className="pi pi-credit-card"></i>
                      Forma de pagamento
                    </h3>

                    <p>
                      {pedido.formaPagamento === "PIX"
                        ? "Pix"
                        : pedido.formaPagamento === "BOLETO"
                          ? "Boleto bancário"
                          : "Cartão de crédito"
                      }
                    </p>

                  </div>

                </div>

                {/* Valores do pedido */}

                <div className="order-summary">

                  <div className="cart-summary-row">

                    <span>Valor dos produtos</span>

                    <span>
                      {(pedido.valorTotal - pedido.valorFrete)
                        .toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL"
                        })}
                    </span>

                  </div>

                  <div className="cart-summary-row">

                    <span>Frete:</span>

                    <span>
                      {pedido.valorFrete.toLocaleString(
                        "pt-BR", {
                        style: "currency",
                        currency: "BRL"
                      }
                      )}
                    </span>

                  </div>

                  <div className="cart-summary-divider"></div>

                  <div className="cart-summary-total">

                    <span>Total do pedido:</span>

                    <strong>
                      {pedido.valorTotal.toLocaleString(
                        "pt-BR", {
                        style: "currency",
                        currency: "BRL"
                      }
                      )}
                    </strong>

                  </div>

                </div>

              </section>

            ))}

          </div>

        )}

      </div>

    </main>
  );
};
