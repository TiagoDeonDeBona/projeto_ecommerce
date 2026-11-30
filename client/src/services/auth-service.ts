import type { IUserRegister, IUserLogin, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

// vamos receber o usuario para registrar 
/*
export interface IUserRegister {
    username: string;
    email: string;
    password: string;
}
*/
// signup para cadastro que vai receber nosso contrato de user register
const signup = async (user: IUserRegister): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.post("/users", user); // fazendo o post para /users

    response = {
      status: data.status,
      success: true,
      message: "Usuário cadastrado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response.status,
      success: false,
      message: "Não foi possível cadastrar o usuário.",
      data: err.response.data
    };
  }

  return response;
}

// login que vai receber a interface
/*
export interface IUserLogin {
    username: string;
    password: string;
}
*/
const login = async (user: IUserLogin): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.post("/login", user);

    response = {
      status: data.status,
      success: true,
      message: "Login bem-sucedido!",
      data: data.data
    };
  } catch (err: any) {
    response = {
      status: err.response.status,
      success: false,
      message: "Não foi possível realizar o login.",
      data: err.response.data
    };
  }

  return response;
}

const AuthService = {
  signup,
  login
};

export default AuthService;