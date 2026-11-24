import type { IResponse } from "@/commons/types";
import { api } from "@/lib/axios";
import { TreeTable } from "primereact/treetable";

// URL que vamos receber os dados
const productURL = "/products"

const findAll = async(): Promise<IResponse> => {
  let response = {} as IResponse;
  // podia ser let response: IResponse; porem nao iniciaria vazio
  // aqui estamos declarando uma variavel que se chama resposne e tem um objeto vazio
  // é let porque posteriormente vamos atribuir um valor para ela
  // o alias AS IResponse não é um apelido igual tem no  banco
  // isso é como eu tivesse tipando o dado ou seja definindo que meu let Response vai ser um objeto que implementa IRESPONSE

  // aqui o try catch serve para verificar o resultado da API, ele tenta executar a requisição
  // caso a promise for rejeitada ele vai para o catch
  // o AXIOS considera sucesso as respostas na faixa de 200 a 299
  try{
    
    // pedir para o professor
    // const data = await api.get<ICategory[]>(categoryURL); 

    const data = await api.get(productURL); // o await aqui serve para indiciar  que vamos aguardar a promisse retornar para seguir as outros intruções
    response = {
      status: data.status,
      success: true,
      message: "Lista de produtos carregada com sucesso!",
      data: data.data,

      // a mas porque data.data tiago?
      /*
        {
            status: 200,
            data: [
                {
                    id: 1,
                    name: "Games",
                    iconUrl: "/assets/categories/games.svg"
                }
            ],
            // outras informações da resposta HTTP
        }
      */
     // aqui o const data vai retornar o corpo da api igual o exemplo acima, porém eu tenho um objeto
     // que possui o status da requisicao e ai sim o objeto que eu quero
     // se o const fosse const retornoApi eu faria data: retornoApi.data
    };
  } catch (err: any) { // err: está aqui por convenção porém é apenas uma variavel
    // ja o any diz para o TypeScript parar de verificar o tipo dessa variavel assim
    // conseguimos pegar o err.response.status sem o TS reclamar que essa propiedade nao exista
    // caso servidor do backend estiver desligado aqui
    // ele nao vai receber um codigo de resposta e pode ficar com undefined sendo um problema
    response = {
      status: err.response.status,
      success: false,
      message: "Falha ao carregar a lista de produtos",
      data: err.response.data,
    };
  }
  return response;
}

const findAllProductsByCategoryId = async(id: number): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const data = await api.get(`${productURL}/category/${id}`);
    response = {
      status: data.status,
      success: true,
      message: "Produtos Filtrados com sucesso!",
      data: data.data
    };
  } catch (err: any) {
    response = {
      status: err.response.status,
      success: false,
      message: "Falha ao carregar os produtos dessa categoria",
      data: err.response.data
    };
  }

  return response;
}

const findById = async(id: number): Promise<IResponse> => {
  let response = {} as IResponse;
  try {
    const data = await api.get(`${productURL}/${id}`); // mesma coisa porem agora concatenando com o id que vamos receber por parametro
    response = {
      status: data.status,
      success: true,
      message: "Produto carregada com sucesso!",
      data: data.data
    };
  } catch (err: any) {
    response = {
      status: err.response.status,
      success: false,
      message: "Falha ao carregar Produto",
      data: err.response.data
    };
  }
  return response;
};
/* Boas praticas para erro pedir para o professor se faz sentido.
catch (err: unknown) {
    if (axios.isAxiosError(err)) {
        response = {
            status: err.response?.status ?? 0,
            success: false,
            message: "Falha ao carregar a lista de categorias",
            data: err.response?.data ?? {},
        };
    } else {
        response = {
            status: 0,
            success: false,
            message: "Ocorreu um erro inesperado",
            data: {},
        };
    }
}
*/
// objeto que vamos exportar todas as funções
  const ProductService = {
    findAll,
    findById,
    findAllProductsByCategoryId
  };

  export default ProductService;
