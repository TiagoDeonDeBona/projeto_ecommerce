import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { AuthenticatedUser, AuthenticationResponse } from "@/commons/types";
import { api } from "@/lib/axios";

interface AuthContextType {
  authenticated: boolean; // verifica se ele ta autenticado ou nao
  initializing: boolean; // esse malandro usamos quando estamos autenticados e damos um f5, enquanto o react esta voltado e verificando no local storage nao sabemos se o usuario esta autenticado
  authenticatedUser?: AuthenticatedUser; // o ? é porque nem sempre teremos usuario conectado ai retorna undefined
  /* 
  vai armazenar as informacoes do usuario que fez o login
  export interface AuthenticatedUser {
      email: string;
      username: string;
      authorities: Authorities[];
  }
  */
  handleLogin: (authenticationResponse: AuthenticationResponse) => Promise<any>;
  /*
  export interface AuthenticationResponse {
    token: string;
    user: AuthenticatedUser;
}
  */
  handleLogout: () => void; // responsavel por encerrar
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {

  // padrao falso porque nao recuperamos a authenticacao
  const [authenticated, setAuthenticated] = useState(false);

  // true porque precisamos verificar o localStorage
  const [initializing, setInitializing] = useState(true);

  // undefined ainda nao recuperamos os dados do usuario
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthenticatedUser | undefined>(undefined);

  useEffect(() => {
    try {
      // recuperamos os dados do localStorage
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("token");

      if (storedUser && storedToken) {
        // convertendo novamente para objeto
        const user = JSON.parse(storedUser) as AuthenticatedUser;
        const token = JSON.parse(storedToken);

        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        setAuthenticatedUser(user);
        setAuthenticated(true);
      }
    } catch {
      // restaura e limpa tudo
      handleLogout();
    } finally {
      // indiferente de ocorrer uma excecao ou nao faz isso
      setInitializing(false);
    }

    const interceptor = api.interceptors.response.use(undefined, (error) => {

      const token = api.defaults.headers.common["Authorization"];

      if (error.response?.status === 401 && token && error.config?.headers?.get("Authorization") === token) {
        handleLogout();
      }

      return Promise.reject(error);

    });

    return () => api.interceptors.response.eject(interceptor);
  }, []);


  // essa funcao vai receber a resposta do token authenticado
  const handleLogin = async (authenticationResponse: AuthenticationResponse) => {
    try { // aqui no try ele vai tentar colocar no localstorage o token da sesao atual e o usuario da sessao atual
      localStorage.setItem("token", JSON.stringify(authenticationResponse.token));

      localStorage.setItem("user", JSON.stringify(authenticationResponse.user));

      api.defaults.headers.common["Authorization"] = `Bearer ${authenticationResponse.token}`; // estamos configurando as estancias padrao dos cabeçalhos nessas requisiçòes

      // atualiza o estado do usuario autenticado
      setAuthenticatedUser(authenticationResponse.user);
      setAuthenticated(true); // e retorna que tem um usuario autenticado

    } catch { // indica que o usuario nao esta autenticado
      setAuthenticatedUser(undefined);
      setAuthenticated(false);
    }
  };

  function handleLogout() {
    // removemos um por um porque localStorage.clear removeria o carrinho tambem
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    delete api.defaults.headers.common["Authorization"]; // removemos o JWT do nosso axios

    setAuthenticated(false);
    setAuthenticatedUser(undefined);
  }

  return (
    <AuthContext.Provider value={{
      authenticated,
      initializing,
      authenticatedUser,
      handleLogin,
      handleLogout
    }}>
      {children}
    </AuthContext.Provider>
  )
};