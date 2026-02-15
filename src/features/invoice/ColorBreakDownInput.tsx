import { useEffect } from "react";
import { useFieldArray, UseFormReturn, useWatch } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CreateInvoiceFormData } from "./invoice.types"; 

const SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL", "5XL", "7XL", "8XL", "9XL", "10XL", "11XL", "12XL"];
const COLORS = ["BLACK", "WHITE", "BLUE", "RED", "GREEN"];

interface Props {
  form: UseFormReturn<CreateInvoiceFormData>;
  itemIndex: number;
}

export function ColorBreakdownInput({ form, itemIndex }: Props) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: `items.${itemIndex}.description.colorBreakDown`,
  });

  const colorBreakDowns = useWatch({
    control: form.control,
    name: `items.${itemIndex}.description.colorBreakDown`,
  });

    const overallQuantity = (colorBreakDowns ?? []).reduce(
      (sum, color) => sum + (Number(color?.totalQuantity) || 0),
      0
    );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold">Color Breakdown</h4>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            append({
              color: undefined,
              customColor: undefined,
              sizes: SIZES.map((s) => ({ size: s, quantity: 0 })),
              totalQuantity: 0,
            })
          }
        >
          Add Color
        </Button>
      </div>

      {fields.map((field, colorIndex) => (
        <ColorBlock
          key={field.id}
          form={form}
          itemIndex={itemIndex}
          colorIndex={colorIndex}
          removeColor={() => remove(colorIndex)}
        />
      ))}

      {overallQuantity > 0 && (
        <div className="flex justify-end pt-4 border-t">
          <div className="text-right">
            <p className="text-sm text-muted-foreground">
              Overall Quantity
            </p>
            <p className="text-lg font-semibold">
              {overallQuantity}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

function ColorBlock({
  form,
  itemIndex,
  colorIndex,
  removeColor,
}: {
  form: UseFormReturn<CreateInvoiceFormData>;
  itemIndex: number;
  colorIndex: number;
  removeColor: () => void;
}) {

  const colorPath = `items.${itemIndex}.description.colorBreakDown.${colorIndex}.color` as const;

  const customColorPath =`items.${itemIndex}.description.colorBreakDown.${colorIndex}.customColor` as const;

  const [color, customColor] = useWatch({
    control: form.control,
    name: [colorPath, customColorPath],
  });

  const usingDropdown = !!color;
  const usingCustom = !!customColor;

  const sizes = useWatch({
    control: form.control,
    name: `items.${itemIndex}.description.colorBreakDown.${colorIndex}.sizes`,
  });

  const totalQuantity = useWatch({
    control: form.control,
    name: `items.${itemIndex}.description.colorBreakDown.${colorIndex}.totalQuantity`,
  });

  // 🔥 Auto-calculate totalQuantity
  useEffect(() => {
    const total = (sizes ?? []).reduce((sum, s) => {
      const qty =
        s.quantity === "" || s.quantity === undefined
          ? 0
          : Number(s.quantity);
      return sum + qty;
    }, 0);

    form.setValue(
      `items.${itemIndex}.description.colorBreakDown.${colorIndex}.totalQuantity`,
      total,
      { shouldDirty: true, shouldValidate: false }
    );
  }, [sizes, form, itemIndex, colorIndex]);
  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-end justify-between gap-4">
        {/* Color Select */}
        <FormField
          control={form.control}
          name={colorPath}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Color</FormLabel>
              <Select value={field.value} disabled={usingCustom} onValueChange={(val)=>{
                field.onChange(val);
                form.setValue(customColorPath, undefined, {
                    shouldDirty: true,
                });
              }}>
                <FormControl>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Select color"/>
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {COLORS.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        />

        {/* ===== CUSTOM COLOR ===== */}
        <FormField
          control={form.control}
          name={customColorPath}
          render={({ field }) => (
            <FormItem className = "w-40">
              <FormLabel>Custom Color</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  disabled={usingDropdown}
                  placeholder="e.g. Maroon"
                  onChange={(e) => {
                    field.onChange(e.target.value);
                    if (e.target.value) {
                      form.setValue(colorPath, undefined, { shouldDirty: true });
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="button" variant="destructive" onClick={removeColor}>
          Remove Color
        </Button>
      </div>

      {/* Sizes Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {SIZES.map((size, sizeIndex) => (
          <FormField
            key={size}
            control={form.control}
            name={`items.${itemIndex}.description.colorBreakDown.${colorIndex}.sizes.${sizeIndex}.quantity`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{size}</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    value={field.value === "" || field.value === undefined ? "" : field.value}
                    onChange={(e) =>
                      field.onChange(e.target.value === "" ? "" : Number(e.target.value))
                    }
                  />
                </FormControl>
              </FormItem>
            )}
          />
        ))}
      </div>

      {/* Total Quantity */}
      {totalQuantity > 0 && (
        <FormField
          control={form.control}
          name={`items.${itemIndex}.description.colorBreakDown.${colorIndex}.totalQuantity`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Total Quantity</FormLabel>
              <FormControl>
                <Input {...field} readOnly className="bg-muted font-semibold"/>
              </FormControl>
            </FormItem>
          )}
        />
      )}
    </Card>
  );
}
