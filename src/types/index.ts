export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstNumber?: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  taxPercent: number;
  description?: string;
}

export interface InvoiceLineItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  date: Date;
  dueDate: Date;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue';
  notes?: string;
}

export interface BusinessSettings {
  companyName: string;
  address: string;
  phone: string;
  email: string;
  gstNumber: string;
  invoicePrefix: string;
  nextInvoiceNumber: number;
  defaultTaxRate: number;
}
