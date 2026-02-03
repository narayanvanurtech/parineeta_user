"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

interface Invoice {
  id: string;
  date: string;
  customer: {
    name: string;
    location: string;
  };
  items: string[];
  amount: string;
  amountNote: string;
  paid?: boolean;
  shipped?: boolean;
  processing?: boolean;
  delivered?: boolean;
  paymentPending?: boolean;
  cod?: boolean;
}

interface Stat {
  icon: string;
  label: string;
  value: string;
  subtitle: string;
}

const InvoicesDashboardPage = () => {
  const router = useRouter();

  const invoices: Invoice[] = [
    {
      id: "PAR-2025-0847",
      date: "Aug 12, 2025",
      customer: {
        name: "Priya Sharma",
        location: "Mumbai"
      },
      items: [
        "Pareenita Crimson Romance Palazzo Set",
        "Pareenita Golden Hour Silk Saree"
      ],
      amount: "₹6,298",
      amountNote: "(Incl. GST)",
      paid: true,
      shipped: true
    },
    {
      id: "PAR-2025-0846",
      date: "Aug 11, 2025",
      customer: {
        name: "Kavitha Reddy",
        location: "Bangalore"
      },
      items: [
        "Pareenita Midnight Celebration Lehenga"
      ],
      amount: "₹4,499",
      amountNote: "(Incl. GST)",
      paid: true,
      processing: true
    }
  ];

  const stats: Stat[] = [
    {
      icon: "📄",
      label: "Total Invoices",
      value: "847",
      subtitle: "(YTD)"
    },
    {
      icon: "💰",
      label: "Total Revenue",
      value: "₹12,47,832",
      subtitle: "(August)"
    },
    {
      icon: "📈",
      label: "Average Order Value",
      value: "₹4,156",
      subtitle: ""
    }
  ];

  const additionalStats: Stat[] = [
    {
      icon: "⏳",
      label: "Pending Payments",
      value: "3 invoices",
      subtitle: "₹8,234"
    },
    {
      icon: "🏆",
      label: "Top Product",
      value: "Pareenita Crimson Romance Series",
      subtitle: ""
    }
  ];

  const handleNavigation = (path: string): void => {
    router.push(path);
  };

  const handleViewDetails = (invoiceId: string): void => {
    router.push(`/invoice-details/${invoiceId}`);
  };

  const CheckIcon = () => (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );

  const ShippingIcon = () => (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
  );

  const ProcessingIcon = () => (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
  );

  const CashIcon = () => (
    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-3 md:p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">📋</span>
                <div>
                  <h1 className="text-xl font-normal tracking-widest mb-1">
                    RECENT INVOICES
                  </h1>
                  <p className="text-xs text-gray-600">Last 30 Days</p>
                </div>
              </div>
              <button 
                onClick={() => handleNavigation('/create-invoice')}
                className="mt-2 md:mt-0 px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded hover:bg-amber-700 transition-colors"
              >
                + Create New Invoice
              </button>
            </div>

            {/* Invoices List */}
            <div className="space-y-3 mb-6">
              {invoices.map((invoice: Invoice) => (
                <div key={invoice.id} className="bg-white border border-gray-200 rounded p-4 hover:shadow-md transition-shadow">
                  {/* Invoice Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div className="mb-2 md:mb-0">
                      <h3 className="text-sm font-medium text-amber-600 mb-1">
                        Invoice # {invoice.id}
                      </h3>
                      <p className="text-xs text-gray-600">Date: {invoice.date}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {invoice.paid && (
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckIcon />
                          Paid
                        </span>
                      )}
                      {invoice.shipped && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">
                          <ShippingIcon />
                          Shipped
                        </span>
                      )}
                      {invoice.processing && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full text-xs">
                          <ProcessingIcon />
                          Processing
                        </span>
                      )}
                      {invoice.delivered && (
                        <span className="flex items-center gap-1 text-xs text-green-600">
                          <CheckIcon />
                          Delivered
                        </span>
                      )}
                      {invoice.paymentPending && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-50 text-orange-700 rounded-full text-xs">
                          <ClockIcon />
                          Payment Pending
                        </span>
                      )}
                      {invoice.cod && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">
                          <CashIcon />
                          COD
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Invoice Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Customer</h4>
                      <p className="text-xs text-gray-900 font-medium">{invoice.customer.name}</p>
                      <p className="text-xs text-gray-600">{invoice.customer.location}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Items</h4>
                      {invoice.items.map((item: string, idx: number) => (
                        <p key={idx} className="text-xs text-gray-900">{item}</p>
                      ))}
                    </div>
                    <div className="text-left md:text-right">
                      <h4 className="text-xs font-medium text-gray-500 mb-1">Amount</h4>
                      <p className="text-sm font-semibold text-gray-900">{invoice.amount}</p>
                      <p className="text-xs text-gray-500">{invoice.amountNote}</p>
                    </div>
                  </div>

                  {/* View Details Button */}
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <button 
                      onClick={() => handleViewDetails(invoice.id)}
                      className="text-xs text-amber-600 hover:text-amber-700 font-medium transition-colors"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats Summary */}
            <div className="bg-white border border-gray-200 rounded p-4">
              <h2 className="text-base font-medium text-gray-900 mb-4">Quick Stats Summary</h2>
              
              {/* Top Row Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                {stats.map((stat: Stat, idx: number) => (
                  <div 
                    key={idx} 
                    className="bg-gray-50 rounded p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => handleNavigation('/invoices')}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{stat.icon}</span>
                      <h3 className="text-xs font-medium text-gray-600">{stat.label}</h3>
                    </div>
                    <p className="text-lg font-semibold text-gray-900 mb-1">{stat.value}</p>
                    {stat.subtitle && (
                      <p className="text-xs text-gray-500">{stat.subtitle}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom Row Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {additionalStats.map((stat: Stat, idx: number) => (
                  <div 
                    key={idx} 
                    className="bg-gray-50 rounded p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => handleNavigation('/invoices')}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{stat.icon}</span>
                      <h3 className="text-xs font-medium text-gray-600">{stat.label}</h3>
                    </div>
                    <p className={`${stat.subtitle ? 'text-base' : 'text-sm'} font-semibold text-gray-900 mb-1`}>
                      {stat.value}
                    </p>
                    {stat.subtitle && (
                      <p className="text-xs text-gray-500">{stat.subtitle}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InvoicesDashboardPage;