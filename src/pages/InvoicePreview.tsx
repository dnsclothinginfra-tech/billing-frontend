import { useParams, useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Printer, Download, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "react-router-dom";
import { mockInvoices, mockCustomers, mockBusinessSettings } from "@/data/mockData";
import { format } from "date-fns";
import { toast } from "sonner";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export default function InvoicePreview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const invoice = mockInvoices.find((inv) => inv.id === id);
  const customer = invoice ? mockCustomers.find((c) => c.id === invoice.customerId) : null;

  if (!invoice) {
    return (
      <MainLayout title="Invoice Not Found">
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground mb-4">The invoice you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/invoices">Back to Invoices</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const handlePrint = () => {
    window.print();
    toast.success("Print dialog opened");
  };

  const handleDownload = () => {
    toast.success("PDF download started");
  };

  return (
    <MainLayout
      title="Invoice Preview"
      actions={
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint} className="gap-2">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload} className="gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
          <Button asChild size="sm" className="gap-2">
            <Link to={`/invoices/${id}/edit`}>
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="gap-2 text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <Card className="max-w-4xl mx-auto p-8 print:shadow-none print:border-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between gap-6 border-b pb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{mockBusinessSettings.companyName}</h1>
              <p className="text-sm text-muted-foreground mt-1">{mockBusinessSettings.address}</p>
              <p className="text-sm text-muted-foreground">{mockBusinessSettings.phone}</p>
              <p className="text-sm text-muted-foreground">{mockBusinessSettings.email}</p>
              {mockBusinessSettings.gstNumber && (
                <p className="text-sm text-muted-foreground mt-2">
                  GST: {mockBusinessSettings.gstNumber}
                </p>
              )}
            </div>
            <div className="text-left sm:text-right">
              <h2 className="text-xl font-semibold text-foreground">INVOICE</h2>
              <p className="text-lg font-medium text-primary mt-1">{invoice.invoiceNumber}</p>
              <div className="mt-4">
                <StatusBadge status={invoice.status} />
              </div>
            </div>
          </div>

          {/* Bill To & Invoice Info */}
          <div className="grid sm:grid-cols-2 gap-6 py-6 border-b">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Bill To
              </h3>
              {customer && (
                <div>
                  <p className="font-semibold text-foreground">{customer.name}</p>
                  <p className="text-sm text-muted-foreground">{customer.address}</p>
                  <p className="text-sm text-muted-foreground">{customer.email}</p>
                  <p className="text-sm text-muted-foreground">{customer.phone}</p>
                  {customer.gstNumber && (
                    <p className="text-sm text-muted-foreground mt-2">GST: {customer.gstNumber}</p>
                  )}
                </div>
              )}
            </div>
            <div className="sm:text-right">
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-muted-foreground">Invoice Date: </span>
                  <span className="text-sm font-medium">
                    {format(new Date(invoice.date), "MMMM dd, yyyy")}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Due Date: </span>
                  <span className="text-sm font-medium">
                    {format(new Date(invoice.dueDate), "MMMM dd, yyyy")}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="py-6">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Description</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Qty</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Rate</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Tax</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.lineItems.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-4 text-sm text-foreground">{item.productName}</td>
                    <td className="py-4 text-sm text-right text-muted-foreground">{item.quantity}</td>
                    <td className="py-4 text-sm text-right text-muted-foreground">
                      {formatCurrency(item.unitPrice)}
                    </td>
                    <td className="py-4 text-sm text-right text-muted-foreground">{item.taxPercent}%</td>
                    <td className="py-4 text-sm text-right font-medium">
                      {formatCurrency(item.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">{formatCurrency(invoice.taxAmount)}</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-bold text-primary">{formatCurrency(invoice.total)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="mt-8 pt-6 border-t">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Notes
              </h3>
              <p className="text-sm text-muted-foreground">{invoice.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-12 pt-6 border-t text-center">
            <p className="text-sm text-muted-foreground">Thank you for your business!</p>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
