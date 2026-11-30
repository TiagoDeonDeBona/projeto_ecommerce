// aqui vai ficar as interfaces que vao servir de contrator para nossas funcoes definindo a estrutura que o objeto deve ter
// exemplo da api quando recebermos uma resposta vamos tratar ela como se tivesse os seguintes campos do IResponse e assim por interface é semelhante ao do JAVA

export interface IResponse {
    status?: number;
    success?: boolean;
    message?: string;
    data?: object
}

// a difernça de ter o ? ou não é caso tiver o campo é opcional caso nao tiver nao é opcional
/* Caso eu tentar fazer isso vai dar erro pelo fato de faltar o campo iconUrl
agora se ele fosse iconUrl?: nao teria problema
const categoria: ICategory = {
    id: 1,
    name: "Games"
};
*/
export interface ICategory {
    id?: number;
    name: string;
    iconUrl: string
}

export interface IProduct {
    id: number;
    name: string;
    description: string;
    price: number;
    category: ICategory;
    imageUrl: string
}

export interface ICartItem {
    product: IProduct;
    quantity: number;
}

// dados para cadastrarmos o usuario
export interface IUserRegister {
    username: string;
    email: string;
    password: string;
}

// dados para fazer o login
export interface IUserLogin {
    username: string;
    password: string;
}

// permissoes do usuario
export interface Authorities {
    authority: string;
}

// dados do usuario autenticado
export interface AuthenticatedUser {
    email: string;
    username: string;
    authorities: Authorities[];
}

// resposta completa do login junto com o JWT
export interface AuthenticationResponse {
    token: string;
    user: AuthenticatedUser;
}

// aqui o id é opcional porque vamos usar tanto apra cadastrar um endereço quandto para receber um novo
export interface IAddress {
    id?: number;
    cep: string;
    rua: string;
    numero: string;
    complemento: string;
    estado: string;
    cidade: string;
    regiao: string;
    uf: string;
    ddd: string;
    nome_recebimento: string;
    telefone_contato: string;
}

export interface IViaCep {
    cep: string;
    logradouro: string;
    complemento: string;
    bairro: string;
    localidade: string;
    uf: string;
    estado: string;
    regiao: string;
    ddd: string;
    erro?: boolean | null;
}

export interface IFrete {
    valorFrete: number;
}

export interface IItemPedido {
    productId: number;
    quantidade: number;
}

export interface IPedido {
    addressId: number;
    formaPagamento: string;
    itemPedido: IItemPedido[];
}

export interface IItemPedidoRealizado {
    id: number;
    productId: number;
    productName: string;
    imageUrl: string;
    quantidade: number;
    precoUnitario: number;
}

export interface IPedidoRealizado {
    id: number;
    addressId: number;
    formaPagamento: string;
    valorTotal: number;
    valorFrete: number;
    dataPedido: string;
    enderecoPedido: IAddress;
    itemPedido: IItemPedidoRealizado[];
}