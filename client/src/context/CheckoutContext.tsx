import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { IAddress } from "@/commons/types";

// aqui vamos estar trabalhando com a etapa de Endreço, a interface vai conter o objeto de endereço e o valor do frete
interface CheckoutDelivery {
  address: IAddress;
  valorFrete: number;
}

interface CheckoutContextType {
  delivery: CheckoutDelivery | null; // aqui vai ser CheckoutDeliviry com os dados do endereço ou null para 
  // quando nao houver endereço selecionado
  setDelivery: (delivery: CheckoutDelivery | null) => void; // set delivery vai trabalhar ou com delivery ou com null 
  formaPagamento: string; // forma de pagamento PIX, DEBITO, CREDITO
  setFormaPagamento: (formaPagamento: string) => void; //aqui é basicamente a assinatura de funcao
  // que vai ser por causa que precisa de uma forma de pagamento
}

interface CheckoutProviderProps {
  children: ReactNode; // mesma coisa dos outros providers
}

// mesma coisa vamos criar um CheckoutContext que vai implementar todas as funcionalidades que vamos jogar no provider depois
export const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

export const CheckoutProvider = ({children}: CheckoutProviderProps) => {

  // aqui nosso provider vai ter 2 funcoes
  // armazenar o endereço e valor do frete
  const [delivery, setDelivery] = useState<CheckoutDelivery | null>(null);
  // armazenar a forma de pagamento
  const [formaPagamento, setFormaPagamento] = useState("");

  // funcionamento igual aos outros provider
  return (
    <CheckoutContext.Provider value={{
      delivery,
      setDelivery,
      formaPagamento,
      setFormaPagamento
    }}>
      {children}
    </CheckoutContext.Provider>
  );
};