import { CreateInvoiceFormData } from "./invoice.types";

export const mapFormToCreateInvoiceDto = (
  data: CreateInvoiceFormData
) => {
  return {
    ...data,
    dueDate: data.dueDate.toISOString().split("T")[0],
  };
};
jsjsj