import { Outlet } from "react-router-dom";
import { TopMenu } from "@/components/top-menu";
import { Footer } from "@/components/footer";
import { AuthDialog } from "@/components/auth-dialog";
import type { AuthDialogMode } from "@/components/auth-dialog";
import { useState, useCallback } from "react";

// aqui basicamente o topmenu é meu componente do header
// footer meu componente no fim da pagina 
//outlet ele identifica qual pagina vamos mostrar atraves da rota e insere sempre o conteudo daquela roda no lugar desse Outlet

export interface LayoutContextType {
  openAuthDialog: (mode: AuthDialogMode) => void; // funcao que abre o formulario de login ou de cadastro
  authDialogVisible: boolean; // indica se a janela de autenticacao esta aberta
}

export const Layout = () => {
  // determina se a janel de autenticacao esta aberta
  const [authDialogVisible, setAuthDialogVisible] = useState(false); 

  // determina qual formulario esta sendo exibvido com valor inicial de login
  const [authDialogMode, setAuthDialogMode] = useState<AuthDialogMode>("login");

  const openAuthDialog = useCallback((mode: AuthDialogMode) => {
    setAuthDialogMode(mode); // vamos receber esse valor la do RequireAuth
    setAuthDialogVisible(true); // mostrar a janela
  }, []);

  return (
    <>
      <TopMenu openAuthDialog={openAuthDialog} />

      <Outlet context={{ openAuthDialog, authDialogVisible }} />

      <Footer />

      <AuthDialog // propiedades fornecidas pelo nosso Layout
        visible={authDialogVisible}
        onHide={() => setAuthDialogVisible(false)}
        mode={authDialogMode}
        onModeChange={setAuthDialogMode}
      />
    </>
  );
};