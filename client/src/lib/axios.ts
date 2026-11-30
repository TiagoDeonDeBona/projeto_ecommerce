import axios from "axios";
// biblioteca propia do JS para fazer requisicoes http com metodos prontos tipo get(), post(), put(), delete()

// aqui basicamente vamos fazer uma variavel receber todo nosso url de requisicao assim
// evita de termos que fazer toda hora await 'http://localhost:8080'.get(`${addressURL}/${id}/frete`);
export const api = axios.create({
  baseURL: 'http://localhost:8080',
});