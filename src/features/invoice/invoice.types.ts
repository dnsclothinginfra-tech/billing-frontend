export type CreateInvoiceFormData = {
  billType: "INTRA_STATE" | "INTER_STATE";
  invoiceNumber?: string;
  dueDate?: Date;

  buyerName?: string;
  buyerGstin?: string;
  buyerPhone?: string;
  buyerEmail?: string;

  buyerAddress?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };

  shippingName?: string;
  shippingGstin?: string;
  shippingPhone?: string;
  shippingEmail?: string;
  shippingAddress?: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };

  items?: {
    description?: {
      productName?: string;
      colorBreakDown?: {
        color?: string;
        customColor?: string;
        sizes?: {
          size?: string;
          quantity?: number | "";
        }[];
        totalQuantity?: number;
      }[];
    };
    hsnCode?: string;
    quantity?: {
      shipped?: number;
      billed?: number;
    };
    per?: "PCS" | "KGS";
    rate?: number;
  }[];

  hasShipping: boolean;
};
