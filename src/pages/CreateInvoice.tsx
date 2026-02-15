import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { InvoiceForm } from "@/features/invoice/InvoiceForm";
import { CreateInvoiceFormData } from "@/features/invoice/invoice.types";
import { mapFormToCreateInvoiceDto } from "@/features/invoice/invoice.mapper";
import { createInvoice } from "@/services/invoice.service";
import { toast } from "sonner";

export default function CreateInvoice() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Default form values (matches API + DTO)
  const defaultValues: CreateInvoiceFormData = {
    billType: "INTRA_STATE",
    dueDate: new Date(),

    buyerName: "",
    buyerGstin: "",
    buyerPhone: "",
    buyerEmail: "",
    buyerAddress: {
      street: "",
      city: "",
      state: "",
      pincode: "",
    },

    // Shipping is OPTIONAL → start undefined
    shippingName: undefined,
    shippingGstin: undefined,
    shippingPhone: undefined,
    shippingEmail: undefined,
    shippingAddress: undefined,

    items: [
      {
        description: {
          productName: "",
          colorBreakDown: [
            {
              color: "",
              sizes: [
                { size: "S", quantity: 0 },
                { size: "M", quantity: 0 },
                { size: "L", quantity: 0 },
                { size: "XL", quantity: 0 },
                { size: "2XL", quantity: 0 },
                { size: "3XL", quantity: 0 },
              ],
              totalQuantity: 0,
            },
          ],
        },
        hsnCode: "",
        quantity: {
          shipped: 0,
          billed: 0,
        },
        per: "PCS",
        rate: 0,
      },
    ],
  };

  // ✅ Page-level submit handler
  const handleSubmit = async (data: CreateInvoiceFormData) => {
    try {
      setIsSubmitting(true);

      // Map frontend form → backend DTO
      const payload = mapFormToCreateInvoiceDto(data);

      await createInvoice(payload);

      toast.success("Invoice created successfully");
      navigate("/invoices");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create invoice");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout title="Create Invoice">
      <InvoiceForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </MainLayout>
  );
}
