import AuthService from "@/services/auth-service";
import { useAuth } from "@/context/hooks/use-auth";
import { useRef, useState } from "react";
import { Toast } from "primereact/toast";
import { Dialog } from "primereact/dialog";
import { Controller, useForm } from "react-hook-form";
import { RegisterForm } from "@/components/register-form";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import type { IUserLogin, AuthenticationResponse } from "@/commons/types";
import "./style.css";

// aqui basicamente estamos criando um tipo que vai aceitar apenas 2 valores
// isso é chamado de Uinon Type
export type AuthDialogMode = "login" | "register";

interface AuthDialogProps {
  visible: boolean;
  onHide: () => void;
  mode: AuthDialogMode; // aqui vai definir em qual formulario sera exibito
  onModeChange: (mode: AuthDialogMode) => void; // permite alterar o formulario exibido
}

export const AuthDialog = ({ visible, onHide, mode, onModeChange }: AuthDialogProps) => {

  const { login } = AuthService;
  const [loading, setLoading] = useState(false);

  const { handleLogin } = useAuth();
  const toast = useRef<Toast>(null);

  const { control, handleSubmit, reset, formState: { errors, isSubmitting }, } = useForm<IUserLogin>({ defaultValues: { username: "", password: "" }, });

  const onSubmit = async (userLogin: IUserLogin) => {

    setLoading(true);

    try {

      const response = await login(userLogin);

      if (response.status === 200 && response.data) {

        const authenticationResponse =
          response.data as AuthenticationResponse;

        handleLogin(authenticationResponse);

        toast.current?.show({
          severity: "success",
          summary: "Sucesso",
          detail: "Login efetuado com sucesso.",
          life: 3000,
        });

        reset();
        onHide();

      } else {

        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Falha ao efetuar login.",
          life: 3000,
        });

      }

    } catch {

      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao efetuar login.",
        life: 3000,
      });

    } finally {
      setLoading(false);
    }
  };

  const handleRegistered = () => {
    toast.current?.show({
      severity: "success",
      summary: "Sucesso",
      detail: "Usuário cadastrado com sucesso.",
      life: 3000
    });
    onModeChange("login"); // muda para o login
  };

  return (
    <>
      <Toast ref={toast} />

      <Dialog
        header={mode === "login" ? "Acesse sua conta" : "Crie sua conta"} // define o titulo do cabecalho
        visible={visible} // controla se a janela esta aberta
        onHide={onHide} // funcao chamada ao solicitar o fechamento
        modal // impede interacao com a pagina atraz
        draggable={false} // impede que o usuario arraste a janea
        resizable={false} // impede que o usuario redimensione a janela
        className="auth-dialog"
      >
        {mode === "login" ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="auth-form"
          >
            <div className="auth-field">

              <label htmlFor="username">
                Usuário
              </label>

              <Controller
                name="username"
                control={control}
                rules={{ required: "Informe o nome de usuário" }}
                render={({ field }) => (
                  <InputText
                    id="username"
                    {...field}
                    placeholder="Digite seu usuário"
                    className={errors.username ? "p-invalid" : ""}
                  />
                )}
              />

              {errors.username && (
                <small className="p-error">
                  {errors.username.message}
                </small>
              )}

            </div>

            <div className="auth-field">

              <label htmlFor="password">
                Senha
              </label>

              <Controller
                name="password"
                control={control}
                rules={{ required: "Informe a senha" }}
                render={({ field }) => (
                  <Password
                    inputId="password"
                    {...field}
                    placeholder="Digite sua senha"
                    toggleMask
                    feedback={false}
                    className={errors.password ? "p-invalid" : ""}
                    inputClassName="auth-password-input"
                  />
                )}
              />

              {errors.password && (
                <small className="p-error">
                  {errors.password.message}
                </small>
              )}

            </div>

            <Button
              type="submit"
              label="Entrar"
              icon="pi pi-sign-in"
              className="auth-submit"
              loading={loading || isSubmitting}
              disabled={loading || isSubmitting}
            />
          </form>
        ) : (
          <RegisterForm onRegistered={handleRegistered} />
        )}

        <div className="auth-switch">

          {mode === "login" ? (

            <>
              <span>Ainda não possui uma conta?</span>

              <button
                type="button"
                onClick={() => onModeChange("register")}
              >
                Cadastre-se
              </button>
            </>

          ) : (

            <>
              <span>Já possui uma conta?</span>

              <button
                type="button"
                onClick={() => onModeChange("login")}
              >
                Entre
              </button>
            </>

          )}

        </div>
      </Dialog>
    </>
  );
};