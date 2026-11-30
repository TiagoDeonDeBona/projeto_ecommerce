import { Controller, useForm } from "react-hook-form";

import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { useRef, useState } from "react";
import { Toast } from "primereact/toast";
import type { IUserRegister } from "@/commons/types";
import AuthService from "@/services/auth-service";

// basicamente um contrato que vamos passar para nosso RegisterForm e possui uma funcao onRegistered
interface RegisterFormProps {
  onRegistered: () => void;
}

/*
o useform vai retornar basicamente isso
{
    control: ...,
    handleSubmit: ...,
    formState: {
        errors: {},
        isSubmitting: false
    },
    reset: ...,
    watch: ...,
    getValues: ...,
    setValue: ...,
    register: ...
}
*/

export const RegisterForm = ({ onRegistered }: RegisterFormProps) => {
  const {
    control, // é o objeto utilizado para gerenciar e conectar os campos
    handleSubmit, // valida e gerencia o envio
    formState: { 
      errors, //  aqui é um objeto que contem os erros de validacao de campos
      isSubmitting // é um valor boleano que indica se o relatorio esta sendo enviado ou naao
    }, 
  } = useForm<IUserRegister>({ //
    // aqui estamos dizendo ao nosso useForm que a estrutura dos itens que vao vir para nosso formulario vao ser da interface IUserRegister
    defaultValues: { // valores iniciais
      username: "",
      email: "",
      password: ""
    },
  });

  // criar o toast
  /* aqui ele usa o useRef porque o useRef mantem o valor independente das renderizações do nosso componente e so recebe uma atualização no seu valor quando usado o toast.current() por isso conseguimos usar ele com valores diferentes somente colocando <Toast ref={toast} /> no visual porque ele é calculado toda vez nos toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao cadastrar usuário.",
        life: 3000,
      });*/

  const toast = useRef<Toast>(null);

  // recuperar o signuop do auth service
  const { signup } = AuthService;
  const [loading, setLoading] = useState(false);

  // vamos declarar uma funcao chamada onSubmit que vai receber um IUserRegister como parametro
  const onSubmit = async (data: IUserRegister) => { // recebemos o data: do handleSubmit()
    setLoading(true); // vamos colocar que a criacao esta em andamento

    try {
      // como recuperamos do AuthService o criar usuario vamos utilizar ele aqui
      const response = await signup(data);

      // aqui verificamos porque nosso IResponse retorna um success que vai definir caso o usuario ta autenticado ou nao caso der certo nos registramos
      if (response.success) {

        onRegistered();

      } else { // caso der errado vamos mostrar um toast de error
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Falha ao cadastrar usuário.",
          life: 3000,
        });
      }

    } catch { // caso dar outro tipo de erro vamo mostrar o toast de erro
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao cadastrar usuário.",
        life: 3000,
      });

    } finally {
      setLoading(false); // colocar que terminamos o cadastro
    }
  };


  return (
    <form
      onSubmit={handleSubmit(onSubmit)} // daqui que vamos receber os dados que vai pada no data: IUserRegister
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