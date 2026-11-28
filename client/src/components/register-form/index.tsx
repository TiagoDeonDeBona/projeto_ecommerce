import { Controller, useForm } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { useRef, useState } from "react";
import { Toast } from "primereact/toast";
import type { IUserRegister } from "@/commons/types";
import AuthService from "@/services/auth-service";

interface RegisterFormProps {
  onRegistered: () => void;
}

export const RegisterForm = ({ onRegistered }: RegisterFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IUserRegister>({
    defaultValues: {
      username: "",
      email: "",
      password: ""
    },
  });

  const toast = useRef<Toast>(null);

  const { signup } = AuthService;
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: IUserRegister) => {
    setLoading(true);

    try {
      const response = await signup(data);

      if (response.success) {

        onRegistered();

      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Falha ao cadastrar usuário.",
          life: 3000,
        });
      }

    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao cadastrar usuário.",
        life: 3000,
      });

    } finally {
      setLoading(false);
    }
  };


  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="auth-form"
      noValidate
    >
      <Toast ref={toast} />

      <div className="auth-field">

        <label htmlFor="register-username">
          Usuário
        </label>

        <Controller
          name="username"
          control={control}
          rules={{ required: "Informe o nome de usuário" }}
          render={({ field }) => (
            <InputText
              id="register-username"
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

        <label htmlFor="register-email">
          E-mail
        </label>

        <Controller
          name="email"
          control={control}
          rules={{
            required: "Informe o e-mail",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Informe um e-mail válido"
            }
          }}
          render={({ field }) => (
            <InputText
              id="register-email"
              {...field}
              type="email"
              placeholder="Digite seu e-mail"
              className={errors.email ? "p-invalid" : ""}
            />
          )}
        />

        {errors.email && (
          <small className="p-error">
            {errors.email.message}
          </small>
        )}

      </div>

      <div className="auth-field">

        <label htmlFor="register-password">
          Senha
        </label>

        <Controller
          name="password"
          control={control}
          rules={{ required: "Informe a senha" }}
          render={({ field }) => (
            <Password
              inputId="register-password"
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
        label="Criar conta"
        icon="pi pi-user-plus"
        className="auth-submit"
        loading={loading || isSubmitting}
        disabled={loading || isSubmitting}
      />

    </form>
  );
};