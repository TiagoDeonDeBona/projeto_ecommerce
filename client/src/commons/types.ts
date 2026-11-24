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
export interface  ICategory {
    id?:  number;
    name:  string;
    iconUrl: string
}

export interface IProduct {
  id?: number;
  name: string;
  description: string;
  price: number;
  category: ICategory;
  imageUrl: string
}