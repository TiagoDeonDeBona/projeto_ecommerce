import { createContext, useState, useEffect } from "react";
// createContext cria um contexto compartilhavel em exemplos seria como criar um useState universal que outros componentes dentro do CartProvider consiga usar 
import type { ReactNode } from "react";
// tipar os elementos react reecebido pelo componente
import type { ICartItem, IProduct } from "@/commons/types";

// essa interface vai ser um contrato de tudo que nosso context devera disponibilizar
interface CartContextType {
  cart: ICartItem[];
  addToCart: (product: IProduct, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  // vai retornar => void porque a função dela é atualizar o estado
  // do carrinho e nao devolver alguma informação
}
// Aqui é semelhante ao ProductCardProps porem ao inves de receber
// um produto vai receber outros elementos react
interface CartProviderProps {
  children: ReactNode; // children = filho ou seja
  // reactnode é um tipo fornecidodo react que representa conteudos que poden ser renderizados tipo o <AppRoutes />
  /*<CartProvider>
    <AppRoutes /> --> aqui vai ser a props do meu carrinho
  </CartProvider>*/
}

// aqui estamos dizendo que nosso CartContext vai devolver um objeto CartContextType ouuu unefined
export const CartContext = createContext<CartContextType | undefined>(undefined);

// cartProvider vai ser o responsavel por armazenar as informaçÕes, implementar as regras do carrinho e disponibilizar atraves do cartContext.
// ele vai receber de parametros todos os filhos que atualmente recebem o contrato de CartProviderProps para renderizarem elementos node
// basicamente é so para dizer que:
/*<CartProvider>
    <AppRoutes /> --> todas minhas rotas vao poder usar o contexto do carrinho
  </CartProvider>*/
export const CartProvider = ({ children }: CartProviderProps) => {

  // aqui vamos inicializar nossa variavel com o valor salvo no local storage caso nao exista nenhum produto no carrinho ai sim inicia como vazio
  // aqui estamos definindo no nosso useState porem o valorinicial vai depender se tivermos algo no localstorage ou se nao tivermos caso tivermos retornamos oque ter no localstorage caso nao tiver retornamo vazio de default
  const [cart, setCart] = useState<ICartItem[]>(() => {
    const savedCart = localStorage.getItem("katiau-cart");

    if (savedCart) {
      return JSON.parse(savedCart);
    }

    return [];
  });

  // stringify transforma o array em string porque o local storage so aceita string
  useEffect(() => {
    localStorage.setItem("katiau-cart", JSON.stringify(cart));
  }, [cart]);
  // useEffect vai renderizar novamente toda vez que tiver uma alteracao no nosso cart

  const addToCart = (product: IProduct, quantity: number) => {
    setCart((currentCart) => { // aqui passamos o carrinho com os produtos anteriores como parametro preservando estado do carrinho

      const existingItem = currentCart.find( // aqui conferimos se eiste o produto ja no carrinho pois retorna o primeiro elemento que satisfaz essa funcao
        item => item.product.id === product.id
      );

      if (existingItem) { // aqui verificamos se retornou algo ou nao
        return currentCart.map((item) => // caso retornou vamos 
          item.product.id === product.id // procurar o item do produto no nosso carrinho, pegar todos os atributos dele e aumentar a quantidade
            ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      // caso nao copiamos o carrinho e incrementamos o produto novo
      return [...currentCart, { product, quantity }];

    })
  }

  // de remover é de boa basicamente pegaremos o carrinho e filtrar oque for para remover criando um novo array sem aquele item
  const removeFromCart = (productId: number) => {
    setCart((currentCart) => {
      return currentCart.filter(
        item => item.product.id !== productId
      );
    });
  };

  // alterar é de boa verifica se a quantidade é valida
  const updateQuantity = (productId: number, quantity: number) => {
    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      return;
    }

    // pega o carrinho do contexto e fazendo um map passando por todos produtos
    // caso o produto for igual do passdo por parametro vamos pegar tudo daquele item e alterar a quantidade
    setCart((currentCart) => {
      return currentCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: quantity } : item
      );
    });
  };

  // limpa o carrinho
  const clearCart = () => {
    setCart([]);
  };

  // provider liberando essas funcoes para usarmos em todos os componentes filhos atraves do nosso use-cart
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

