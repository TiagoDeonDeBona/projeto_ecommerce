import { useContext } from "react";
import { CartContext } from "@/context/CartContext";

export const useCart = () => {
  const context = useContext(CartContext);

  if(!context) {
    throw new Error("useCart precisa estar dentro de um CartProvider");
    // aqui basicamente vai ser para verificar se o meu componente
    // esta como children co meu cartProvider para poder recuperar
    // esse contexto
  }

  return context;
}