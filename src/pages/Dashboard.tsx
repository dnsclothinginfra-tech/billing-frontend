import { MainLayout } from "@/components/layout/MainLayout";
import { KPICard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import { DollarSign, FileText, Clock, Users, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { mockInvoices } from "@/data/mockData";
import { format } from "date-fns";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export default function Dashboard() {
  const totalRevenue = mockInvoices.reduce((acc, inv) => acc + inv.total, 0);
  const paidInvoices = mockInvoices.filter((inv) => inv.status === "paid");
  const pendingInvoices = mockInvoices.filter((inv) => inv.status === "pending");
  const paidAmount = paidInvoices.reduce((acc, inv) => acc + inv.total, 0);
  const uniqueCustomers = new Set(mockInvoices.map((inv) => inv.customerId)).size;

  const recentInvoices = [...mockInvoices]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <MainLayout
      title="Dashboard"
      actions={
        <Button asChild className="gap-2">
          <Link to="/invoices/create">
            <Plus className="h-4 w-4" />
            New Invoice
          </Link>
        </Button>
      }
    >
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KPICard
            title="Total Revenue"
            value={formatCurrency(totalRevenue)}
            icon={DollarSign}
            trend={{ value: 12.5, isPositive: true }}
          />
          <KPICard
            title="Paid Invoices"
            value={formatCurrency(paidAmount)}
            description={`${paidInvoices.length} invoices`}
            icon={FileText}
            trend={{ value: 8.2, isPositive: true }}
          />
          <KPICard
            title="Pending Amount"
            value={formatCurrency(totalRevenue - paidAmount)}
            description={`${pendingInvoices.length + (mockInvoices.length - paidInvoices.length - pendingInvoices.length)} invoices`}
            icon={Clock}
          />
          <KPICard
            title="Total Customers"
            value={uniqueCustomers.toString()}
            description="Active customers"
            icon={Users}
            trend={{ value: 4.1, isPositive: true }}
          />
        </div>

        {/* Recent Invoices */}
        <Card className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Invoices</CardTitle>
            <Button variant="ghost" size="sm" asChild className="gap-1 text-sm">
              <Link to="/invoices">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Invoice</th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Customer</th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                    <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((invoice, index) => (
                    <tr
                      key={invoice.id}
                      className="border-b last:border-0 animate-slide-in"
                      style={{ animationDelay: `${0.05 * index}s` }}
                    >
                      <td className="py-4">
                        <Link
                          to={`/invoices/${invoice.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {invoice.invoiceNumber}
                        </Link>
                      </td>
                      <td className="py-4 text-sm text-foreground">{invoice.customerName}</td>
                      <td className="py-4 text-sm text-muted-foreground">
                        {format(new Date(invoice.date), "MMM dd, yyyy")}
                      </td>
                      <td className="py-4 text-right text-sm font-medium">
                        {formatCurrency(invoice.total)}
                      </td>
                      <td className="py-4">
                        <StatusBadge status={invoice.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
