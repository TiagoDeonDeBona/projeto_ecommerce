import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { AuthenticatedUser, AuthenticationResponse } from "@/commons/types";
import { api } from "@/lib/axios";

// representar a estrutura do nosso AuthContext
interface AuthContextType {
  authenticated: boolean; // recebe o estado se ele esta autenticado ou nao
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
  // handleLogin nome da funcao
  // AuthenticationResponse tipo do parametro
  // vai retornar uma promisse porque a declaracao dela é assync

  handleLogin: (authenticationResponse: AuthenticationResponse) => Promise<any>;
  /*
  export interface AuthenticationResponse {
    token: string;
    user: AuthenticatedUser;
    que vai ser
      export interface AuthenticatedUser {
          email: string;
          username: string;
          authorities: Authorities[];
      }
}
  */
  handleLogout: () => void; // responsavel por encerrar
}

// essa vai ser a interface que nosso AuthProvider vai receber
// basicamente esse children é todo elemento filho entao 
// vamos receber algo equivalente a:
/*
  <AuthProvider> 
    <CartProvider> -> children 
      <App />
    </CartProvider>
  </AuthProvider>
*/
// ja o ReactNode representa os valores que podem ser o children ex
/*<App />, <h1>Tags</h1> menos um objeto comum tipo {name: "Musse"}*/
// é usado porque nao queremos limitar quais componentes podem ser colocados dentro do nosso provider
interface AuthProviderProps {
  children: ReactNode;
}

// essa constante armazenara o objeto de contexto criado pelo react
// precisamos exportar porque posteriormente utilizaremos esse contexto em outro arquivo no nosso use-auth.ts
// createContext é responsavel por criar APENAS o nosso contexto 
// recebendo como tipo de objeto nosso AuthContextType ou undefined porem vai inicializar como undefined
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// aqui o children vai ser a propiedade recebida pelo componente já os ({}) é chamado de desestruturacao de objetos, assim no final ao inves de retornarmos:
/*
return (
        <AuthContext.Provider value={...}>
            {props.children}
        </AuthContext.Provider>
    );
podemos retornar
return (
        <AuthContext.Provider value={...}>
            {children}
        </AuthContext.Provider>
    );

*/
export const AuthProvider = ({ children }: AuthProviderProps) => {

  // inicia com false porque quando a aplicacao é inicializada ainda nao recuperamos nenhuma informacao
  // de autenticacao do localStorage posteriormente se recuperado e logado sera True se nao continuara false
  const [authenticated, setAuthenticated] = useState(false);

  // começa como true porque sempre no inicio da aplicacao ele vai verificar o localStorage
  const [initializing, setInitializing] = useState(true);

  // aqui diferente dos outros vamos passar diretamente o AuthenticatedUser que vai retornar o email, username e authorities[] passamos por parametro ele como valor inicial para o TypeScript conseguir identificar que esse useState vai trabalhar com esse tipo de objeto diferentemente dos outros que ele consegue identificar que é true ou false pelos valores iniciais
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthenticatedUser | undefined>(undefined);

  useEffect(() => {
    try {
      // recuperamos os dados do localStorage
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("token");

      // caso possuir valores recupera elees
      // lembrando que possuir valores nao siginifica que o JWT vai estar valido pois pode estar vencido
      if (storedUser && storedToken) {
        // convertendo novamente para objeto
        // como o JSON.parse retorna um valor any ou seja para o TS nao implicar
        // utilizamos o as AuthenticatedUser para informar qual estrutura esperamos recuperar
        const user = JSON.parse(storedUser) as AuthenticatedUser;
        const token = JSON.parse(storedToken);

        // aqui basicamente é
        // api nossa instancia do axios
        // defaults configuracoes padrao da instancia
        // headers configuracao dos cabecalhos http
        // commom cabecalhos comuns aos diferentes metodos HTTP
        // ["Authorization"] cabecalho que desejamos configurar
        // aqui o Bearer vai ser o metodo normal de verificarmos
        // e o token é o token recuperado anteriormente
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        setAuthenticatedUser(user); // atribuimos o usuario recuperado ao AuthenticatedUser
        setAuthenticated(true); // dizemos true que o usuario esta autenticado
      }
    } catch {
      // restaura e limpa tudo, informacoes, cabecalhos, evitando manter uma autenticacao local inconsistente
      handleLogout();
    } finally {
      // indiferente de ocorrer uma excecao ou nao faz isso que é dizer que ja percoreu os dados e o estado atual do usuario é o que esta.
      setInitializing(false);
    }

    // intercept é um recurso do axios que permite interceptar requisicoes ou resposta http para executar determinadas intrucoes
    // existem 2 tipos principais
    // api.interceptors.response que é executado quando o axios recebe uma resposta ou ocorre um erro
    // api.interceptors.request que é executada antes de enviar uma requisicao ao backend

    // use() é responsavel por registrar o interceptor, ele recebe duas funcoes
    /*
      api.interceptors.response.use(
        funcaoDeSucesso,
        funcaoDeErro
    );
    */
    // no nosso exemplo estamos pegando apenas para interceptar os erros quando da certo nao queremos fazer nada

    const interceptor = api.interceptors.response.use(undefined, (error) => {

      // vamos recuperar o token atual
      const token = api.defaults.headers.common["Authorization"];

      //1 aqui vamos verificar se o backend retornou 401 Unauthorized (invalido ou expirado)
      // o ? aqui evita que tenteamos acessar o atributo status de um objeto que nao exista
      //2 estamos verificando se existe um valor recuperado do nosso token
      
      /*
      3 -> aqui é doidera o axios por padrao retorna um objeto de error:
      error = {
          response: {
              status: 401
          },

          config: {
              url: "/addresses",
              method: "get",

              headers: {
                  Authorization: "Bearer TOKEN_A"
              }
          }
      };

      //1 aqui vamos verificar se o backend retornou 401 Unauthorized (invalido ou expirado)
      // o ? aqui evita que tenteamos acessar o atributo status de um objeto que nao exista
      //2 estamos verificando se existe um valor recuperado do nosso token
      //3 entra no erro retornado do axios e verifica se o token que tem la é igual ao token que recuperamos
      */
      if (error.response?.status === 401 && token && error.config?.headers?.get("Authorization") === token) {
        handleLogout();
      }

      return Promise.reject(error); // mantem a promisse rejeitada para o nosso service tratar.
      // caso apenas retornasemos return error; nossa promisse do services iria tratar como cumprida e retornaria data.status

    });

    // remove o interceptor
    return () => api.interceptors.response.eject(interceptor);
  }, []);


  // essa funcao ela vai receber uma authenticationResponse que possui o usuario autenticado e o Token
  const handleLogin = async (authenticationResponse: AuthenticationResponse) => {
    try { // try de caso existir vamos colocar o token e o usuario no localstorage, por conta desse cara aqui conseguimos recuperar os dados quando damos F5
      localStorage.setItem("token", JSON.stringify(authenticationResponse.token));

      localStorage.setItem("user", JSON.stringify(authenticationResponse.user));

      api.defaults.headers.common["Authorization"] = `Bearer ${authenticationResponse.token}`; // estamos configurando as estancias padrao dos cabeçalhos nessas requisiçòes

      // atualiza o estado do usuario autenticado
      setAuthenticatedUser(authenticationResponse.user);
      setAuthenticated(true); // e retorna que tem um usuario autenticado

    } catch { // caso der algum erro restauramos os estados de autenticacao
      setAuthenticatedUser(undefined);
      setAuthenticated(false);
    }
  };

  // aqui remove tudo caso tenha que deslogar o usuario
  function handleLogout() {
    // removemos um por um porque localStorage.clear removeria o carrinho tambem
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    delete api.defaults.headers.common["Authorization"]; // removemos o JWT do nosso axios

    setAuthenticated(false);
    setAuthenticatedUser(undefined);
  }

  // como criamos o contexto la encima agora vamos usar o Provider que o react disponibiliza
  // o value é a prop que passamos anteriormente possuindo todos os metodos que tinhamos na nossa interface que sera compartilhada com os elementos filhos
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