import { api } from "@/lib/api";
import { CreateInvoiceFormData } from "@/features/invoice/invoice.types";

export type CreateInvoicePayload = Omit<CreateInvoiceFormData, "dueDate"> & { dueDate: string };

export const createInvoice = async (payload: CreateInvoicePayload) => {
  const response = await api.post("/create", payload);
  return response.data;
};