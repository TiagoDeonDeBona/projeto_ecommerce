import type { IAddress, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const addressURL = "/addresses";

const findAll = async (): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.get(addressURL);

    response = {
      status: data.status,
      success: true,
      message: "Endereços carregados com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar os endereços.",
      data: err.response?.data
    };
  }

  return response;
};

const findById = async (id: number): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.get(`${addressURL}/${id}`);

    response = {
      status: data.status,
      success: true,
      message: "Endereço carregado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao carregar o endereço.",
      data: err.response?.data
    };
  }

  return response;
};

const save = async (address: IAddress): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.post(addressURL, address);

    response = {
      status: data.status,
      success: true,
      message: "Endereço cadastrado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao cadastrar o endereço.",
      data: err.response?.data
    };
  }

  return response;
};

// aqui no update vamos receber 2 parametros 1 que vai ser o id do endereço que vamos arrumar
// e o outro parametro vai ser o endereço
const update = async (id: number, address: IAddress): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.put(`${addressURL}/${id}`, address);

    response = {
      status: data.status,
      success: true,
      message: "Endereço atualizado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao atualizar o endereço.",
      data: err.response?.data
    };
  }

  return response;
};

const deleteById = async (id: number): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.delete(`${addressURL}/${id}`);

    response = {
      status: data.status,
      success: true,
      message: "Endereço excluído com sucesso!"
    };

  } catch (err: any) {

    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao excluir o endereço.",
      data: err.response?.data
    };
  }

  return response;
};

const consultarCep = async (cep: string): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.get(`${addressURL}/cep/${cep}`);

    response = {
      status: data.status,
      success: true,
      message: "CEP encontrado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao consultar o CEP.",
      data: err.response?.data
    };
  }

  return response;
};

const consultarFrete = async (id: number): Promise<IResponse> => {
  let response = {} as IResponse;

  try {
    const data = await api.get(`${addressURL}/${id}/frete`);

    response = {
      status: data.status,
      success: true,
      message: "Frete calculado com sucesso!",
      data: data.data
    };

  } catch (err: any) {
    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao calcular o frete.",
      data: err.response?.data
    };

  }

  return response;
};

const AddressService = {
  findAll,
  findById,
  save,
  update,
  deleteById,
  consultarCep,
  consultarFrete
};

export default AddressService;