import { z } from "zod";

const addressSchema = z.object({
  street: z.string(),
  city: z.string(),
  state: z.string(),
  pincode: z.string(),
});

const sizeSchema = z.object({
  size: z.string(),
  quantity: z.number().min(0),
});

const colorBreakDownSchema = z.object({
  color: z.string().optional(),
  customColor: z.string().min(2).optional(),
  sizes: z.array(sizeSchema).min(1),
  totalQuantity: z.number().min(0),
}).refine(
  (data) => !!data.color || !!data.customColor,
  {
    message: "Either select a color or enter a custom color",
    path: ["color"],
  }
);

export const createInvoiceSchema = z.object({
  billType: z.enum(["INTRA_STATE", "INTER_STATE"]),
  invoiceNumber: z.string().optional(),
  dueDate: z.date(),

  buyerName: z.string().min(1, "Buyer name required"),
  buyerGstin: z.string().min(5, "Invalid GSTIN"),
  buyerPhone: z.string().min(10),
  buyerAddress: addressSchema,

  shippingName: z.string().optional(),
  shippingGstin: z.string().optional(),
  shippingPhone: z.string().optional(),
  shippingEmail: z.string().email().optional(),
  shippingAddress: addressSchema.optional(),

  items: z.array(
    z.object({
      description: z.object({
        productName: z.string(),
        colorBreakDown: z.array(colorBreakDownSchema).min(1),
      }),
      hsnCode: z.string().min(1, "HSN Code required"),
      quantity: z.object({
        shipped: z.number().min(1, "Shipped require"),
        billed: z.number().min(1, "Billed required"),
      }),
      per: z.literal("PCS"),
      rate: z.number().min(0),
    })
  ).min(1),
}).superRefine((data, ctx) => {
  const hasShipping =
    data.shippingName ||
    data.shippingGstin ||
    data.shippingPhone ||
    data.shippingEmail ||
    data.shippingAddress;

  if (hasShipping) {
    if (!data.shippingName) {
      ctx.addIssue({
        path: ["shippingName"],
        message: "Shipping name is required",
        code: z.ZodIssueCode.custom,
      });
    }

    if (!data.shippingAddress) {
      ctx.addIssue({
        path: ["shippingAddress"],
        message: "Shipping address is required",
        code: z.ZodIssueCode.custom,
      });
    }
  }
});