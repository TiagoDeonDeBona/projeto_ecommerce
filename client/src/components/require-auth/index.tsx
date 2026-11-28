import { useEffect } from "react";
import { Outlet, Link, useOutletContext } from "react-router-dom";
import { useAuth } from "@/context/hooks/use-auth";
import type { LayoutContextType } from "@/components/layout";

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

    <Outlet />

  ) : (

    <main className="auth-required">

      <h2>Você precisa estar conectado para continuar.</h2>

      <button
        type="button"
        onClick={() => openAuthDialog("login")}
      >
        Entrar
      </button>

      <Link to="/cart">
        Voltar ao carrinho
      </Link>

    </main>

  );
}