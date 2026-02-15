import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createInvoiceSchema } from "./invoice.schema";
import { CreateInvoiceFormData } from "./invoice.types";

export function InvoiceForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: {
  defaultValues: CreateInvoiceFormData;
  onSubmit: (data: CreateInvoiceFormData) => void;
  isSubmitting: boolean;
}) {
  const form = useForm<CreateInvoiceFormData>({
    resolver: zodResolver(createInvoiceSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  return (
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
    <div>
      <label>Buyer Name</label>
      <input
        {...form.register("buyerName")}
        className="border p-2 w-full"
      />
    </div>

    <button type="submit">
      Create Invoice
    </button>
  </form>
);

}
