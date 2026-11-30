import { Dialog } from "primereact/dialog";
import { Controller, useForm } from "react-hook-form";
import { InputText } from "primereact/inputtext";
import { InputMask } from "primereact/inputmask";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useRef, useState, useEffect } from "react";
import type { IAddress, IViaCep } from "@/commons/types";
import AddressService from "@/services/address-service";
import "./style.css";

// interface implementando tudo que vamos possuir no nosso AddressDialog
interface AddressDialogProps {
  visible: boolean; // se ele é visivel
  onHide: () => void; // alterar no estado para t ornar visivel
  onSaved: () => void; // se foi salvo
  addressToEdit: IAddress | null; // aqui É o objeto de address que vai ser recebido quando editarmos porem pode ser null porque nem sempre
  // vamos estar editando endereço 
}

// aqui temos os campos padrao do endereço
const emptyAddress: IAddress = {
  cep: "",
  rua: "",
  numero: "",
  complemento: "",
  estado: "",
  cidade: "",
  regiao: "",
  uf: "",
  ddd: "",
  nome_recebimento: "",
  telefone_contato: ""
};

// aqui é o nome que vamos receber e o titulo que ele vai ter no formulario
// tambem o min e max para limitar quantidade de caracteres
const fields = [
  { name: "nome_recebimento", label: "Nome do destinatário", min: 1, max: 70 },
  { name: "telefone_contato", label: "Telefone", min: 11, max: 11 },
  { name: "cep", label: "CEP", min: 8, max: 8 },
  { name: "rua", label: "Rua", min: 2, max: 70 },
  { name: "numero", label: "Número", min: 1, max: 5 },
  { name: "complemento", label: "Complemento", min: 1, max: 70 },
  { name: "cidade", label: "Cidade", min: 3, max: 40 },
  { name: "uf", label: "UF", min: 2, max: 2 },
  { name: "estado", label: "Estado", min: 4, max: 25 },
  { name: "regiao", label: "Região", min: 3, max: 20 },
] as const; 
// aqui o as const vai ser para nao conseguirmos alterar o valor ser somente leitura e o typescript identificar como valores especificos
// e nao apenas string fazendo com que o controller consegue identificar que os nomes correspondem as propiedades da interface IAddress

export const AddressDialog = ({ visible, onHide, onSaved, addressToEdit }: AddressDialogProps) => {

  // importando toast que vamos usar
  const toast = useRef<Toast>(null);

  const {
    control, // permite o controller se comunicar com o formulario
    handleSubmit, // valida os campos e executa nossa funcao de envio caso sejam validos
    reset, // reinicia ou subistitui os valores do formulario
    getValues, // recupera os valores atuais dos campos
    setValue, // atualiza o valor de um campo
    formState: { 
      errors, // armazena os erros de validacao
      isSubmitting // indica se o formulario esta sendo submetido
    }
  } = useForm<IAddress>({
    defaultValues: emptyAddress
  });

  // vamos armazenar o cep 
  const [loadingCep, setLoadingCep] = useState(false);

  useEffect(() => {

    // caso tiver visivel 
    if (visible) {

      // e tivermos um objeto de endereço para editar, o endereço vamos receber la na AddressPage quando o usuario cica em alterar
      /* 
        <button
            onClick={() => {
                setAddressToEdit(address);
                setAddressDialogVisible(true);
            }}
        >
            <i className="pi pi-pencil"></i>
        </button>
      */
      if (addressToEdit) {
        reset(addressToEdit); // resetamos o valor dos campos conforme era anteriormente o endereço
      } else {
        reset(emptyAddress); // retorna os endereço em branco
      }

    }

  }, [visible, addressToEdit, reset]);
  // vai mudar a reexecução do efeito

  const consultarCep = async () => {
    const cep = getValues("cep"); // pegamos o valor de cep

    if (!/^\d{8}$/.test(cep)) { // verifica se o cep tem 8 numero
      toast.current?.show({ // caso nao satisfazer a oprecao retorna cep invalido
        severity: "warn",
        summary: "CEP inválido",
        detail: "Informe um CEP com 8 números.",
        life: 3000
      });

      return;
    }
    // se nao vamos dizer que ele essta carregando o CEP
    setLoadingCep(true);

    try {
      const response = await AddressService.consultarCep(cep); // aguarda resposta do backend
      if (response.success && response.data) { // se chegou certo e com os dados
        const endereco = response.data as IViaCep; // vamos receber o endereço com a estrutura do IViaCep qeu sao os campos que esperamos

        // aqui atribuimos os valores que retornou do backend para o formulario
        setValue("rua", endereco.logradouro ?? ""); // 
        setValue("cidade", endereco.localidade ?? "");
        setValue("uf", endereco.uf ?? "");
        setValue("estado", endereco.estado ?? "");
        setValue("regiao", endereco.regiao ?? "");
        setValue("ddd", endereco.ddd ?? "");
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: response.status === 404
            ? "CEP não encontrado."
            : "Não foi possível consultar o CEP.",
          life: 3000
        });

      }

    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível consultar o CEP.",
        life: 3000
      });
    } finally {
      setLoadingCep(false); // finalizamos a etapa de carregando cep
    }
  };

  // responsavel por salvar endereço ou editar caso endereço ja exista
  const onSubmit = async (address: IAddress) => {

    // o DD vai puchar automaticamente quando o cara consulta o CEP preenche automaticamente o dd assim nao temos uma forma
    // de preencher manual ou seja sempre que ele for 0 nao foi preenchido o cep
    if (!address.ddd) {
      toast.current?.show({
        severity: "warn",
        summary: "Atenção",
        detail: "Consulte o CEP antes de salvar o endereço.",
        life: 3000
      });

      return;
    }

    try {

      let response;

      if (addressToEdit && addressToEdit.id !== undefined) { // se eu tiver um endereço para editar e ele nao for undefined
        response = await AddressService.update( addressToEdit.id, address ); // atualizo as informações no backend
      } else { // caso nao ter um endereço para editar entao eu to cadastrando um novo
        response = await AddressService.save(address);  // ai eu salvo
      }

      if (response.success) { // se ocorer tudo bem
        reset(); // limpo os campos
        onSaved(); // faz a função handleAddressSaved do nosso AddressPage
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Não foi possível salvar o endereço.",
          life: 3000
        });
      }

    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível salvar o endereço.",
        life: 3000
      });
    }

  };

  return (
    <>
      <Toast ref={toast} />

      <Dialog
        header="Endereço"
        visible={visible}
        onHide={() => {
          if (!isSubmitting && !loadingCep) {
            reset();
            onHide();
          }
        }}
        modal
        draggable={false}
        resizable={false}
        className="address-dialog"
      >

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="address-form"
          noValidate
        >

          <div className="address-form-grid">

            {fields.map(({ name, label, min, max }) => (

              <div
                className={`address-field field-${name}`}
                key={name}
              >

                <label htmlFor={name}>
                  {label}
                </label>

                <Controller
                  name={name}
                  control={control}
                  rules={{
                    required: "Campo obrigatório",
                    minLength: {
                      value: min,
                      message: `Mínimo de ${min} caracteres`
                    },
                    maxLength: {
                      value: max,
                      message: `Máximo de ${max} caracteres`
                    },
                    validate: (value) =>
                      value.trim().length >= min ||
                      "Informe um valor válido",
                    ...(name === "cep" ? {
                      pattern: {
                        value: /^\d{8}$/,
                        message: "Informe um CEP com 8 números"
                      }
                    } : {})
                  }}
                  render={({ field }) => (

                    <div className="address-input-wrapper">

                      {name === "cep" || name === "telefone_contato" ? (

                        <InputMask
                          id={name}
                          name={field.name}
                          value={field.value}
                          onBlur={field.onBlur}
                          ref={field.ref}
                          onChange={(event) => {
                            const value = event.value ?? "";

                            if (name === "cep" && value !== field.value) {
                              setValue("ddd", "");
                            }

                            field.onChange(value);
                          }}
                          mask={
                            name === "cep"
                              ? "99999-999"
                              : "(99) 99999-9999"
                          }
                          placeholder={
                            name === "cep"
                              ? "00000-000"
                              : "(00) 00000-0000"
                          }
                          unmask
                          className={errors[name] ? "p-invalid" : ""}
                          disabled={name === "cep" && loadingCep}
                        />

                      ) : (

                        <InputText
                          id={name}
                          {...field}
                          className={errors[name] ? "p-invalid" : ""}
                        />

                      )}

                      {name === "cep" && (

                        <Button
                          type="button"
                          icon="pi pi-search"
                          label="Buscar"
                          className="address-search-cep"
                          loading={loadingCep}
                          disabled={loadingCep || isSubmitting}
                          onClick={consultarCep}
                        />

                      )}

                    </div>

                  )}
                />

                {errors[name] && (
                  <small className="p-error">
                    {errors[name]?.message}
                  </small>
                )}

              </div>

            ))}

          </div>

          <div className="address-dialog-actions">

            <Button
              type="button"
              label="Cancelar"
              outlined
              disabled={isSubmitting || loadingCep}
              onClick={() => {
                reset();
                onHide();
              }}
            />

            <Button
              type="submit"
              label="Salvar endereço"
              icon="pi pi-check"
              loading={isSubmitting}
              disabled={isSubmitting || loadingCep}
              className="address-save-button"
            />

          </div>

        </form>

      </Dialog>
    </>
  );
};