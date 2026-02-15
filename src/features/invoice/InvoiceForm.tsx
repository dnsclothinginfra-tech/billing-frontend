import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createInvoiceSchema } from "./invoice.schema";
import { CreateInvoiceFormData } from "./invoice.types";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ColorBreakdownInput } from "./ColorBreakDownInput";


interface InvoiceFormProps {
  defaultValues: CreateInvoiceFormData;
  onSubmit: (data: CreateInvoiceFormData) => void;
  isSubmitting: boolean;
}

export function InvoiceForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: InvoiceFormProps) {
  const form = useForm<CreateInvoiceFormData>({
    resolver: zodResolver(createInvoiceSchema),
    defaultValues,
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

        {/* ================= INVOICE META ================= */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice Information</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">

            {/* Invoice Number */}
            <FormField
              control={form.control}
              name="invoiceNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Invoice Number (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="INV-001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Bill Type */}
            <FormField
              control={form.control}
              name="billType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bill Type (Optional)</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="INTRA_STATE">Intra State</SelectItem>
                      <SelectItem value="INTER_STATE">Inter State</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Due Date */}
            <FormField
              control={form.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Due Date (Optional)</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      value={field.value?.toISOString().split("T")[0]}
                      onChange={(e) =>
                        field.onChange(new Date(e.target.value))
                      }
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          </CardContent>
        </Card>

        {/* ================= BUYER DETAILS ================= */}
        <Card>
          <CardHeader>
            <CardTitle>Buyer Details</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">

            {/* Buyer Name */}
            <FormField
              control={form.control}
              name="buyerName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Buyer Name (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Buyer GSTIN */}
            <FormField
              control={form.control}
              name="buyerGstin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>GSTIN (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Buyer Phone */}
            <FormField
              control={form.control}
              name="buyerPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Buyer Email (optional) */}
            <FormField
              control={form.control}
              name="buyerEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email (optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address – Street */}
            <FormField
              control={form.control}
              name="buyerAddress.street"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Street (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address – City */}
            <FormField
              control={form.control}
              name="buyerAddress.city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address – State */}
            <FormField
              control={form.control}
              name="buyerAddress.state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address – Pincode */}
            <FormField
              control={form.control}
              name="buyerAddress.pincode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pincode (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

          </CardContent>
        </Card>

        {/* ================= SHIPPING DETAILS (OPTIONAL) ================= */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Shipping Details</span>

              {/* Toggle */}
              <FormField
                control={form.control}
                name="hasShipping"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          field.onChange(checked);

                          if (checked) {
                            // enable shipping → initialize fields
                            form.setValue("shippingName", "");
                            form.setValue("shippingGstin", "");
                            form.setValue("shippingPhone", "");
                            form.setValue("shippingEmail", "");
                            form.setValue("shippingAddress", {
                              street: "",
                              city: "",
                              state: "",
                              pincode: "",
                            });
                          } else {
                            // disable shipping → clear fields
                            form.setValue("shippingName", undefined);
                            form.setValue("shippingGstin", undefined);
                            form.setValue("shippingPhone", undefined);
                            form.setValue("shippingEmail", undefined);
                            form.setValue("shippingAddress", undefined);
                          }
                        }}
                      />
                      <FormLabel className="text-sm font-normal">
                        Consignee Address
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />

            </CardTitle>
          </CardHeader>

          {/* Render only when shipping enabled */}
          {form.watch("shippingName") !== undefined && (
            <CardContent className="grid gap-4 sm:grid-cols-2">

              {/* Shipping Name */}
              <FormField
                control={form.control}
                name="shippingName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shipping Name (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Shipping GSTIN */}
              <FormField
                control={form.control}
                name="shippingGstin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GSTIN (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Shipping Phone */}
              <FormField
                control={form.control}
                name="shippingPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Shipping Email */}
              <FormField
                control={form.control}
                name="shippingEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address – Street */}
              <FormField
                control={form.control}
                name="shippingAddress.street"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Street (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address – City */}
              <FormField
                control={form.control}
                name="shippingAddress.city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address – State */}
              <FormField
                control={form.control}
                name="shippingAddress.state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Address – Pincode */}
              <FormField
                control={form.control}
                name="shippingAddress.pincode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pincode (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </CardContent>
          )}
        </Card>

        {fields.map((item, index) => (
          <div key={item.id} className="space-y-6">
            {/* ================= ITEM BASIC DETAILS ================= */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Product {index + 1}</span>
                  {fields.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => remove(index)}
                    >
                      Remove Product
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">

                {/* Row 1: Product Name + HSN Code */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name={`items.${index}.description.productName`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Product Name (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`items.${index}.hsnCode`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>HSN Code (Optional)</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Row 2: Rate + Per */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name={`items.${index}.rate`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rate (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            {...field}
                            onChange={(e) =>
                              field.onChange(
                                e.target.value === "" ? "" : Number(e.target.value)
                              )
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`items.${index}.per`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Per (Optional)</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="PCS">PCS</SelectItem>
                            <SelectItem value="KGS">KGS</SelectItem>
                            <SelectItem value="%">%</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 mt-4">

                  {/* Shipped Quantity */}
                  <FormField
                    control={form.control}
                    name={`items.${index}.quantity.shipped`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Shipped Quantity (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            {...field}
                            onChange={(e) =>
                              field.onChange(e.target.value === "" ? "" : Number(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Billed Quantity */}
                  <FormField
                    control={form.control}
                    name={`items.${index}.quantity.billed`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Billed Quantity (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            {...field}
                            onChange={(e) =>
                              field.onChange(e.target.value === "" ? "" : Number(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                </div>
              </CardContent>
            </Card>

            {/* ================= COLOR BREAKDOWN ================= */}
            < Card >
              <CardHeader>
                <CardTitle>Color Breakdown</CardTitle>
              </CardHeader>

              <CardContent>
                <ColorBreakdownInput
                  form={form}
                  itemIndex={index}
                />
              </CardContent>
            </Card>
          </div>
        ))
        }

        {/* ================= ADD PRODUCT BUTTON ================= */}
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            append({
              description: {
                productName: "",
                colorBreakDown: [
                  {
                    color: "",
                    sizes: [
                      { size: "S", quantity: "" },
                      { size: "M", quantity: "" },
                      { size: "L", quantity: "" },
                      { size: "XL", quantity: "" },
                      { size: "2XL", quantity: "" },
                      { size: "3XL", quantity: "" },
                      { size: "4XL", quantity: "" },
                      { size: "5XL", quantity: "" },
                      { size: "7XL", quantity: "" },
                      { size: "8XL", quantity: "" },
                      { size: "9XL", quantity: "" },
                      { size: "10XL", quantity: "" },
                      { size: "11XL", quantity: "" },
                      { size: "12XL", quantity: "" },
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
            })
          }
        >
          + Add Product
        </Button>

        {/* ================= SUBMIT ================= */}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Invoice"}
        </Button>
      </form >
    </Form >
  );
}
