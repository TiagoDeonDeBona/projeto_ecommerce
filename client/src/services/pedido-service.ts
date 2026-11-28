
import type { IPedido, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const pedidoURL = "/pedidos";

const save = async (pedido: IPedido): Promise<IResponse> => {

  let response = {} as IResponse;

  try {

    const data = await api.post(pedidoURL, pedido);

    response = {
      status: data.status,
      success: true,
      message: "Pedido realizado com sucesso!",
      data: data.data
    };

  } catch (err: any) {

    response = {
      status: err.response?.status,
      success: false,
      message: "Falha ao realizar o pedido.",
      data: err.response?.data
    };

  }

  return response;
};

const PedidoService = {
  save
};

export default PedidoService;
