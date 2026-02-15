import { z } from "zod";

const addressSchema = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  pincode: z.string().optional(),
});

const sizeSchema = z.object({
  size: z.string().optional(),
  quantity: z.number().min(0).or(z.literal("")).optional(),
});

const colorBreakDownSchema = z.object({
  color: z.string().optional(),
  customColor: z.string().optional(),
  sizes: z.array(sizeSchema).optional(),
  totalQuantity: z.number().min(0).optional(),
});

export const createInvoiceSchema = z.object({
  billType: z.enum(["INTRA_STATE", "INTER_STATE"]),
  invoiceNumber: z.string().optional(),
  dueDate: z.date().optional(),

  buyerName: z.string().optional(),
  buyerGstin: z.string().optional(),
  buyerPhone: z.string().optional(),
  buyerAddress: addressSchema.optional(),

  shippingName: z.string().optional(),
  shippingGstin: z.string().optional(),
  shippingPhone: z.string().optional(),
  shippingEmail: z.string().email().optional().or(z.literal("")),
  shippingAddress: addressSchema.optional(),

  items: z.array(
    z.object({
      description: z.object({
        productName: z.string().optional(),
        colorBreakDown: z.array(colorBreakDownSchema).optional(),
      }).optional(),
      hsnCode: z.string().optional(),
      quantity: z.object({
        shipped: z.number().optional(),
        billed: z.number().optional(),
      }).optional(),
      per: z.enum(["PCS", "KGS"]).optional(),
      rate: z.number().min(0).optional(),
    })
  ).optional(),
});