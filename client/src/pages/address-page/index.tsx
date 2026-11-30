import { useEffect, useState, useRef } from "react";
import type { IAddress, IFrete } from "@/commons/types";
import AddressService from "@/services/address-service";
import { AddressDialog } from "@/components/address-dialog";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/hooks/use-cart";
import { useCheckout } from "@/context/hooks/use-checkout";
import "@/pages/cart-page/style.css";
import "./style.css";

interface AddressPageProps {
  checkout?: boolean; // nosso boolean que vai definir se vamos entrar na rota dentro do checkout ou dentro do top menu endereços
}

// checkout aqui é porque caso 
export const AddressPage = ({ checkout = true }: AddressPageProps) => {
  const [addresses, setAddresses] = useState<IAddress[]>([]); // recebe os endereço retornado pelaa api
  const [loading, setLoading] = useState(true); // controla o carregamento da pagina
  const [message, setMessage] = useState(""); // define as mensagems
  const [addressDialogVisible, setAddressDialogVisible] = useState(false); // controla abetura do modal
  const [addressToEdit, setAddressToEdit] = useState<IAddress | null>(null); // armazena o endereço que sera editado
  const [valorFrete, setValorFrete] = useState<number | null>(null); // armazena volor do frete
  const [loadingFrete, setLoadingFrete] = useState(false); // indica se estamos consultando o frete
  const [erroFrete, setErroFrete] = useState(false); // indica caso de erro no frete

  const toast = useRef<Toast>(null);
  const { cart } = useCart();
  const { delivery, setDelivery } = useCheckout(); // armazena o objeto de endereço e valor do frente
  const [selectedAddressId, setSelectedAddressId] = useState<number | null> ( checkout ? delivery?.address.id ?? null : null);
  // aqui vamos verificar se jestamos na rota de checkout e se ja tem um objeto de endereço vindo do checkout 

  const navigate = useNavigate();

  const totalPrice = cart.reduce((total, item) => total + item.product.price * item.quantity, 0); // calculo do preco total do carrinho
  const totalPedido = totalPrice + (valorFrete ?? 0); // calculo do preco total do pedido

  // etapas
  const steps = [
    { label: "Carrinho", icon: "pi pi-shopping-cart" },
    { label: "Endereço", icon: "pi pi-map-marker" },
    { label: "Entrega", icon: "pi pi-truck" },
    { label: "Pagamento", icon: "pi pi-credit-card" },
    { label: "Revisão", icon: "pi pi-eye" },
    { label: "Concluir", icon: "pi pi-check-circle" }
  ];

  // itens distintos no carrinho
  const totalQuantity = cart.length;

  const loadAddresses = async () => {
    setLoading(true); // indicar que estamos carregando o endereço
    setMessage("");

    try {
      const response = await AddressService.findAll(); // recebemos todos os endereços

      if (response.success && Array.isArray(response.data)) {
        setAddresses(response.data as IAddress[]); // verificamos se deu boa
      } else {
        setMessage("Não foi possível carregar os endereços.");
      }
    } catch {
      setMessage("Não foi possível carregar os endereços.");
    } finally {
      setLoading(false);
    }

  };

  useEffect(() => {
    loadAddresses(); // carrega todos os endereços
  }, [])

  // parte de calcular frete
  useEffect(() => {
    let active = true; 
    // esse cara vai servir para que uma requisicao antiga nao sobrescreva o resultado de uma mais recente
    // caso selecionarmos o endereço casa e depois o trabalho caso o endereço casa responder em 3 segundos e o de trabalho em 1
    // vai mostrar o valor da casa para o endereço do trablho

    // vamos setar tudo como null porque caso o usuario seleciona o endereço da casa e depois selecionar o do trabalho
    // vamos limpar e parar de mostrar o da casa
    setValorFrete(null); 
    setErroFrete(false);
    setLoadingFrete(false);

    // nao sem endereço selecionado ou estamos na vendo pela aba de enderço nao fazemos nada 
    if (!checkout || selectedAddressId === null) { 
      return;
    }


    const loadFrete = async () => {
      setLoadingFrete(true); // indica que estamos processando o frete

      const response = await AddressService.consultarFrete(selectedAddressId); // consultando frete

      if (!active) {
        return;
      }

      if (response.success && response.data) {
        const frete = response.data as IFrete;
        setValorFrete(frete.valorFrete); 
      } else {
        setErroFrete(true);
      }
      setLoadingFrete(false);
    };

    loadFrete();

    return () => {
      active = false;
    };

  }, [selectedAddressId, addresses, checkout]);
  // aqui vamos recalcular efeito quando trocar o endereço, atualizar a lista de endereço ou trocarmos o modo do checkout

  const handleAddressSaved = () => {
    setDelivery(null); // limpa o endereço selecionado e o valor do frete

    setAddressDialogVisible(false); // fecha o modal
    loadAddresses(); // carrega os endereços atualizado

    toast.current?.show({
      severity: "success",
      summary: "Sucesso",
      detail: addressToEdit
        ? "Endereço atualizado com sucesso!"
        : "Endereço cadastrado com sucesso!",
      life: 3000
    });

  };

  // funcao de deletar
  const handleDeleteAddress = async (id: number) => {
    try {

      const response = await AddressService.deleteById(id);

      if (response.success) {
        setDelivery(null);
        setSelectedAddressId(null);
        loadAddresses();

        toast.current?.show({
          severity: "success",
          summary: "Sucesso",
          detail: "Endereço excluído com sucesso!",
          life: 3000
        });

      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Não foi possível excluir o endereço.",
          life: 3000
        });

      }

    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível excluir o endereço.",
        life: 3000
      });
    }

  };

  // modal bonitinho de ter certeza para apagar um endereço
  const confirmDeleteAddress = (id: number) => {
    confirmDialog({
      message: "Tem certeza de que deseja remover este endereço?",
      header: "Confirmar remoção",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Remover",
      rejectLabel: "Cancelar",
      acceptClassName: "p-button-danger",
      accept: () => handleDeleteAddress(id)
    });
  };

  // aqui vamos continuar para proxima etapa
  const handleContinue = () => {

    // percoremos o array de endereços e achamos o endereço selecionado para editar
    const selectedAddress = addresses.find(
      address => address.id === selectedAddressId
    );

    if (!selectedAddress || valorFrete === null // validacoes basicas
      || loadingFrete || erroFrete
      || loading || message || cart.length === 0) {
      return;
    }

    setDelivery({ // atualizamos nosso delivery com um endereço e valor de frete
      address: selectedAddress,
      valorFrete: valorFrete
    });

    navigate("/checkout/delivery"); // navegamos para pagina de delivery
  };

  return (
    <main className="cart-page address-page">

      <ConfirmDialog />
      <Toast ref={toast} />

      <div className="cart-page-container">

        {/* Etapas da compra */}
        {checkout && (

          <div className="checkout-steps">

            {steps.map((step, index) => (
              <div
                key={step.label}
                className={`checkout-step ${index <= 1 ? "active" : ""}`}
              >
                <i className={step.icon}></i>
                <span>{step.label}</span>
              </div>
            ))}

          </div>
        )}

        <div className={checkout ? "cart-page-layout" : "my-addresses-layout"}>
          {/* Listagem dos endereços */}

          <section className="address-panel">

            <h2> {checkout ? "Selecione seu endereço:" : "Meus endereços"} </h2>

            {loading ? (

              <p>Carregando endereços...</p>

            ) : message ? (

              <p>{message}</p>

            ) : addresses.length === 0 ? (

              <div className="address-empty">
                <i className="pi pi-map-marker"></i>

                <p>Você ainda não possui endereços cadastrados.</p>
              </div>

            ) : (

              <div className="address-list">

                {addresses.map((address) => (

                  <div
                    key={address.id}
                    className={`address-card ${selectedAddressId === address.id
                      ? "selected"
                      : ""
                      }`}
                  >

                    <label className="address-option">

                      {checkout ? (

                        <input
                          type="radio"
                          name="address"
                          value={address.id}
                          checked={selectedAddressId === address.id}
                          disabled={address.id === undefined}
                          onChange={() => {
                            setDelivery(null);
                            setSelectedAddressId(address.id ?? null);
                          }}
                        />

                      ) : (

                        <i className="pi pi-map-marker"></i>

                      )}

                      <span>
                        {address.rua}, {address.numero} -
                        {" "}{address.cidade}, {address.uf},
                        CEP {address.cep}
                      </span>

                    </label>

                    {(!checkout || selectedAddressId === address.id) && (

                      <>

                        <button
                          type="button"
                          className="address-edit"
                          aria-label="Editar endereço"
                          onClick={() => {
                            setAddressToEdit(address);
                            setAddressDialogVisible(true);
                          }}
                        >
                          <i className="pi pi-pencil"></i>
                        </button>

                        <button
                          type="button"
                          className="address-delete"
                          aria-label="Excluir endereço"
                          onClick={() => {
                            if (address.id !== undefined) {
                              confirmDeleteAddress(address.id);
                            }
                          }}
                        >
                          <i className="pi pi-trash"></i>
                        </button>

                      </>

                    )}

                  </div>

                ))}

              </div>

            )}

            <button
              type="button"
              className="address-create"
              onClick={() => {
                setAddressToEdit(null);
                setAddressDialogVisible(true);
              }}
            >
              Cadastrar novo endereço
            </button>

          </section>

          {/* Área lateral */}

          {checkout && (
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

                <div className="cart-summary-row address-shipping">

                  <span>Frete:</span>

                  <span>
                    {loadingFrete
                      ? "Calculando..."
                      : erroFrete
                        ? "Indisponível"
                        : valorFrete !== null
                          ? valorFrete.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                          })
                          : "A calcular"
                    }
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
                  disabled={
                    selectedAddressId === null ||
                    valorFrete === null ||
                    loadingFrete ||
                    erroFrete ||
                    loading ||
                    !!message ||
                    cart.length === 0
                  }
                  onClick={handleContinue}
                >
                  Continuar
                </button>

                <Link to="/cart" className="cart-back">
                  Voltar
                </Link>

              </section>

            </aside>
          )}

        </div>

      </div>

      <AddressDialog
        visible={addressDialogVisible}
        onHide={() => setAddressDialogVisible(false)}
        onSaved={handleAddressSaved}
        addressToEdit={addressToEdit}
      />

    </main>
  );
};
