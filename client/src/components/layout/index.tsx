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
  openAuthDialog: (mode: AuthDialogMode) => void;
  authDialogVisible: boolean;
}

export const Layout = () => {

  const [authDialogVisible, setAuthDialogVisible] = useState(false);

  const [authDialogMode, setAuthDialogMode] =
    useState<AuthDialogMode>("login");

  const openAuthDialog = useCallback((mode: AuthDialogMode) => {
    setAuthDialogMode(mode);
    setAuthDialogVisible(true);
  }, []);

  return (
    <>
      <TopMenu openAuthDialog={openAuthDialog} />

      <Outlet context={{ openAuthDialog, authDialogVisible }} />

      <Footer />

      <AuthDialog
        visible={authDialogVisible}
        onHide={() => setAuthDialogVisible(false)}
        mode={authDialogMode}
        onModeChange={setAuthDialogMode}
      />
    </>
  );
};