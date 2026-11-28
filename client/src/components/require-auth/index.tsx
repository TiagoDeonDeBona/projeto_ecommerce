import { useEffect } from "react";
import { CheckoutProvider } from "@/context/CheckoutContext";
import { Outlet, Link, useOutletContext } from "react-router-dom";
import { useAuth } from "@/context/hooks/use-auth";
import type { LayoutContextType } from "@/components/layout";
import { Button } from "primereact/button";
import "./style.css";

export function RequireAuth() {

  const { authenticated, initializing } = useAuth();

  const { openAuthDialog } =
    useOutletContext<LayoutContextType>();

  useEffect(() => {

    if (!initializing && !authenticated) {
      openAuthDialog("login");
    }

  }, [initializing, authenticated, openAuthDialog]);

  if (initializing) return null;

  return authenticated ? (
    <CheckoutProvider>
      <Outlet />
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