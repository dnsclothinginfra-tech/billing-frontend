import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { InvoiceForm } from "@/features/invoice/InvoiceForm";
import { CreateInvoiceFormData } from "@/features/invoice/invoice.types";
import { mapFormToCreateInvoiceDto } from "@/features/invoice/invoice.mapper";
import { toast } from "sonner";
import {
  createInvoice,
  downloadInvoicePdf,
} from "@/services/invoice.service";

export default function CreateInvoice() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultValues: CreateInvoiceFormData = {
    billType: "INTRA_STATE",
    dueDate: new Date(),
    hasShipping: false,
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
                { size: "4XL", quantity: 0 },
                { size: "5XL", quantity: 0 },
                { size: "7XL", quantity: 0 },
                { size: "8XL", quantity: 0 },
                { size: "9XL", quantity: 0 },
                { size: "10XL", quantity: 0 },
                { size: "11XL", quantity: 0 },
                { size: "12XL", quantity: 0 },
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

  const handleSubmit = async (data: CreateInvoiceFormData) => {
    try {
      setIsSubmitting(true);

      // 1️⃣ Create invoice
      const payload = mapFormToCreateInvoiceDto(data);
      console.log('🔥 Before API call');
      const response = await createInvoice(payload);
      console.log('🔥 After API call', response);
      const invoiceId = response.data._id;
      const invoiceNumber = response.data.invoiceNumber;

      toast.success("Invoice created successfully");

      // 2️⃣ Download PDF
      const pdfResponse = await downloadInvoicePdf(invoiceId);

      const blob = new Blob([pdfResponse.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Invoice_${invoiceNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      // 3️⃣ Navigate to list
      navigate("/invoices");
    } catch (error) {
      console.error(error);
      toast.error("Failed to create or download invoice");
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