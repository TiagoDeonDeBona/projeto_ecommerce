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

interface AddressDialogProps {
  visible: boolean;
  onHide: () => void;
  onSaved: () => void;
  addressToEdit: IAddress | null;
}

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

export const AddressDialog = ({ visible, onHide, onSaved, addressToEdit }: AddressDialogProps) => {

  const toast = useRef<Toast>(null);

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<IAddress>({
    defaultValues: emptyAddress
  });

  const [loadingCep, setLoadingCep] = useState(false);

  useEffect(() => {

    if (visible) {

      if (addressToEdit) {
        reset(addressToEdit);
      } else {
        reset(emptyAddress);
      }

    }

  }, [visible, addressToEdit, reset]);

  const consultarCep = async () => {
    const cep = getValues("cep");

    if (!/^\d{8}$/.test(cep)) { // verifica se o cep tem 8 numero
      toast.current?.show({
        severity: "warn",
        summary: "CEP inválido",
        detail: "Informe um CEP com 8 números.",
        life: 3000
      });

      return;
    }

    setLoadingCep(true);

    try {
      const response = await AddressService.consultarCep(cep);
      if (response.success && response.data) {
        const endereco = response.data as IViaCep;

        setValue("rua", endereco.logradouro ?? "");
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
      setLoadingCep(false);
    }
  };

  const onSubmit = async (address: IAddress) => {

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

      if (addressToEdit && addressToEdit.id !== undefined) {
        response = await AddressService.update( addressToEdit.id, address );
      } else {
        response = await AddressService.save(address);
      }

      if (response.success) {
        reset();
        onSaved();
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