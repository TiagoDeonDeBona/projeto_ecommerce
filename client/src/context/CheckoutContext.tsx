import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { IAddress } from "@/commons/types";

interface CheckoutDelivery {
  address: IAddress;
  valorFrete: number;
}

interface CheckoutContextType {
  delivery: CheckoutDelivery | null;
  setDelivery: (delivery: CheckoutDelivery | null) => void;
  formaPagamento: string;
  setFormaPagamento: (formaPagamento: string) => void;
}

interface CheckoutProviderProps {
  children: ReactNode;
}

export const CheckoutContext =
  createContext<CheckoutContextType | undefined>(undefined);

export const CheckoutProvider = ({
  children
}: CheckoutProviderProps) => {

  const [delivery, setDelivery] = useState<CheckoutDelivery | null>(null);
  const [formaPagamento, setFormaPagamento] = useState("");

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