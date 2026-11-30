import { useEffect } from "react";
import { CheckoutProvider } from "@/context/CheckoutContext";
import { Outlet, Link, useOutletContext } from "react-router-dom";
import { useAuth } from "@/context/hooks/use-auth";
import type { LayoutContextType } from "@/components/layout";
import { Button } from "primereact/button";
import "./style.css";
// esse cara vai ser responsavel por verificar se o usuario esta autenticado antes de permitir a renderização de uma página protegida abrindo automaticamente o formulario de login caso o usuario tente acessar uma dessas paginas sem estar autenticado
/* 
     Rotas protegidas 
        <Route element={<RequireAuth />}>
          <Route path="/checkout/address" element={<AddressPage />} />
          <Route path="/checkout/delivery" element={<DeliveryPage />} />
          <Route path="/checkout/payment" element={<PaymentPage />} />
          <Route path="/checkout/review" element={<ReviewPage />} />
          <Route path="/checkout/success" element={<SuccessPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/addresses" element={<AddressPage checkout={false} />}/>
        </Route>
*/

export function RequireAuth() {
  // aqui vamos recuperar os estados de autenticacao
  const { authenticated, initializing } = useAuth();

  // useOutletContext é um hook fornecido pelo React Router que permite acessar as informações disponibilizadas por ma rota pai atraves do seu Outlet
  // o nosso layout possui essa interface 
  /*
  export interface LayoutContextType {
    openAuthDialog: (mode: AuthDialogMode) => void;
    authDialogVisible: boolean;
  }

  aqui basicamente estamos recuperando essa interface do nosso layout o useOutletContext permite nos pegarmos do layout esse componente pelo fato de no nosso AppRoutes termos o RequireAuth como filho funciona semelhante ao useContext do nosso auth
  <Route element={<Layout />}>
    <Route element={<RequireAuth />}>
  */
  const { openAuthDialog } =
    useOutletContext<LayoutContextType>();

  useEffect(() => {

    // se ja terminamos de recuperar os dados(!initializing) e o usuario nao esta autenticado (!authenticated)
    if (!initializing && !authenticated) {
      openAuthDialog("login"); // abre o modal de login
    }
    // vamos executar esse useEffect quando algum desses 3 mudarem
  }, [initializing, authenticated, openAuthDialog]);

  if (initializing) return null; // esse cara é importante porque verificamos se caso o nosso initializing estiver recuperando uma autenticacao nao carrega a pagina de login

  // aqui vai mostrar dependendo do que resultar do operador ternario
  // condicao ? valorSeVerdadeiro : valorSeFalso
  return authenticated ? (
    <CheckoutProvider>
      <Outlet /> {/* aqui basicamente vai ser a pagina acessada*/}
    </CheckoutProvider>
  ) : (
    <main className="auth-required">

      <div className="auth-required-card">

        <i className="pi pi-lock auth-required-icon"></i>

        <h2>Acesso restrito</h2>

        <p>Você precisa entrar na sua conta para continuar.</p>

        <Button
          label="Entrar na minha conta"
          icon="pi pi-sign-in"
          className="auth-required-button"
          onClick={() => openAuthDialog("login")}
        />

        <Link to="/cart" className="auth-required-back">
          Voltar ao carrinho
        </Link>

      </div>

    </main>
  );
}