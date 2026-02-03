"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { checkPaymentStatusAPI } from '@/app/api/payment.api';

interface OrderItem {
  _id: string;
  product: string;
  name: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
  image?: string;
}

interface OrderData {
  _id: string;
  orderId?: string;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: string;
  paymentStatus: string;
  createdAt: string;
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
}

const PaymentStatusPage = () => {
  const router = useRouter();
  
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useState<URLSearchParams | null>(null);

  // Get search params safely on client side only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setSearchParams(params);
    }
  }, []);

  const status = searchParams?.get('status');
  const method = searchParams?.get('method');
  const orderId = searchParams?.get('orderId');

  useEffect(() => {
    if (searchParams) {
      loadOrderData();
    }
  }, [searchParams]);

  const loadOrderData = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Loading order data for:', { orderId, status, method });

      // Try to get order data from multiple sources
      let order: OrderData | null = null;

      // 1. Try to fetch from API if we have orderId
      if (orderId) {
        try {
          console.log('📡 Fetching order data from API...');
          const result = await checkPaymentStatusAPI(orderId);
          if (result.success && result.order) {
            order = result.order;
            console.log('✅ Order data from API:', order);
          }
        } catch (apiError) {
          console.log('❌ API fetch failed, trying localStorage...');
        }
      }

      // 2. Try localStorage as fallback
      if (!order) {
        const storedOrderData = localStorage.getItem('orderData');
        const storedPaymentData = localStorage.getItem('paymentData');
        const storedPaymentMethod = localStorage.getItem('paymentMethod');
        
        if (storedOrderData) {
          try {
            const parsedOrder = JSON.parse(storedOrderData);
            if (parsedOrder) {
              order = parsedOrder;
              if (storedPaymentMethod && order) {
                order.paymentMethod = storedPaymentMethod;
              }
              console.log('💾 Order data from localStorage:', order);
            }
          } catch (e) {
            console.error('Error parsing stored order data:', e);
          }
        } else if (storedPaymentData) {
          try {
            const paymentData = JSON.parse(storedPaymentData);
            order = {
              _id: orderId || `temp-${Date.now()}`,
              orderId: orderId || undefined,
              items: paymentData.productData ? [paymentData.productData] : [],
              totalAmount: paymentData.totalAmount || 0,
              shippingAddress: paymentData.address || {
                fullName: 'Customer',
                street: 'Address not available',
                city: '',
                state: '',
                zipCode: '',
                country: 'India',
                phone: ''
              },
              paymentMethod: method || storedPaymentMethod || 'online',
              paymentStatus: status || 'pending',
              createdAt: new Date().toISOString()
            };
            console.log('💳 Order data from paymentData:', order);
          } catch (e) {
            console.error('Error parsing payment data:', e);
          }
        }
      }

      // 3. Create fallback data if nothing else works
      if (!order) {
        const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
        const storedPaymentMethod = localStorage.getItem('paymentMethod');
        
        order = {
          _id: orderId || `temp-${Date.now()}`,
          orderId: orderId || undefined,
          items: cartItems || [],
          totalAmount: cartItems.reduce((sum: number, item: any) => sum + (item.price * (item.quantity || 1)), 0),
          shippingAddress: {
            fullName: localStorage.getItem('userName') || 'Customer',
            street: 'Address information not available',
            city: '',
            state: '',
            zipCode: '',
            country: 'India',
            phone: localStorage.getItem('userPhone') || ''
          },
          paymentMethod: method || storedPaymentMethod || 'cod',
          paymentStatus: status || 'success',
          createdAt: new Date().toISOString()
        };
        console.log('🔄 Using fallback order data:', order);
      }

      // Ensure payment method is correctly set with priority:
      // 1. URL method parameter
      // 2. localStorage paymentMethod
      // 3. Existing order paymentMethod
      if (method) {
        order.paymentMethod = method;
      } else {
        const storedPaymentMethod = localStorage.getItem('paymentMethod');
        if (storedPaymentMethod) {
          order.paymentMethod = storedPaymentMethod;
        }
      }

      // Ensure _id is always defined
      if (!order._id) {
        order._id = orderId || `temp-${Date.now()}`;
      }

      // Ensure items is always an array
      if (!order.items) {
        order.items = [];
      }

      setOrderData(order);

    } catch (err: any) {
      console.error('❌ Error loading order data:', err);
      setError(err.message || 'Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get payment method display text
  const getPaymentMethodDisplay = (method: string) => {
    switch (method) {
      case 'cod':
        return { 
          text: 'Cash on Delivery', 
          badge: 'COD',
          badgeColor: 'bg-gray-600',
          status: 'Payment on Delivery'
        };
      case 'card':
        return { 
          text: 'Credit/Debit Card', 
          badge: 'CARD',
          badgeColor: 'bg-blue-600',
          status: 'Payment completed'
        };
      case 'upi':
        return { 
          text: 'UPI Payment', 
          badge: 'UPI',
          badgeColor: 'bg-purple-600',
          status: 'Payment completed'
        };
      case 'netbanking':
        return { 
          text: 'Net Banking', 
          badge: 'NETBANKING',
          badgeColor: 'bg-green-600',
          status: 'Payment completed'
        };
      default:
        return { 
          text: method || 'Online Payment', 
          badge: (method || 'ONLINE').toUpperCase(),
          badgeColor: 'bg-gray-600',
          status: 'Payment completed'
        };
    }
  };

  const handleDownloadInvoice = () => {
    router.push('/invoice');
  };

  const handleShopMore = () => {
    router.push('/saree');
  };

  // Safe order ID display
  const getOrderDisplayId = () => {
    if (!orderData?._id) return 'ORDER_NOT_FOUND';
    return `ORDER${orderData._id.slice(-8).toUpperCase()}`;
  };

  // Safe tracking number
  const getTrackingNumber = () => {
    if (!orderData) return 'TRK_NOT_AVAILABLE';
    return orderData.razorpayPaymentId || `TRK${orderData._id?.slice(-12) || 'DEFAULT'}`.toUpperCase();
  };

  // Calculate order summary - FIXED: Added null check for orderData.items
  const calculateOrderSummary = () => {
    if (!orderData || !orderData.items) return { subtotal: 0, shipping: 0, tax: 0, discount: 0, total: 0 };

    const subtotal = orderData.items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const shipping = 5.00;
    const tax = subtotal * 0.10; // 10% tax
    const discount = 0; // You can calculate discounts based on your logic
    const total = orderData.totalAmount || (subtotal + shipping + tax - discount);

    return { subtotal, shipping, tax, discount, total };
  };

  const orderSummary = calculateOrderSummary();

  const getStatusText = () => {
    switch (status) {
      case 'success':
        return { text: 'Payment successful', color: 'text-teal-600' };
      case 'pending':
        return { text: 'Payment pending', color: 'text-yellow-600' };
      case 'failed':
        return { text: 'Payment failed', color: 'text-red-600' };
      default:
        return { text: 'Order confirmed', color: 'text-teal-600' };
    }
  };

  const statusInfo = getStatusText();

  // Show loading state until searchParams are available or data is loading
  if (!searchParams || loading) {
    return (
      <div className="min-h-screen bg-[#FAF6EF] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b4513] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF6EF] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={handleShopMore}
            className="bg-[#8b4513] text-white px-6 py-2 rounded hover:bg-[#6a3410] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-[#FAF6EF] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No order data found</p>
          <button 
            onClick={handleShopMore}
            className="bg-[#8b4513] text-white px-6 py-2 rounded hover:bg-[#6a3410] transition-colors"
          >
            Shop Now
          </button>
        </div>
      </div>
    );
  }

  const paymentMethodInfo = getPaymentMethodDisplay(orderData.paymentMethod);

  return (
    <div className="min-h-screen bg-[#FAF6EF] p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="border-b border-gray-200 px-6 md:px-8 py-4 bg-white rounded-t-lg">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className={`${statusInfo.color} text-sm font-medium mb-1`}>
                {statusInfo.text}
              </p>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">Thanks for ordering</h1>
              <p className="text-gray-600 text-xs mt-1">
                {status === 'success' 
                  ? 'Your payment was successful and your order is being processed.'
                  : 'We appreciate your order, we are currently processing it.'}
              </p>
            </div>
            <div className="text-left md:text-right">
              <h2 className="text-lg md:text-xl font-bold text-gray-900">
                {getOrderDisplayId()}
              </h2>
              <p className="text-gray-600 text-xs mt-1">
                {orderData.createdAt ? new Date(orderData.createdAt).toLocaleDateString() : 'Date not available'}
              </p>
            </div>
          </div>
        </div>

        {/* Tracking Number */}
        <div className="px-6 md:px-8 py-3 border-b border-gray-200 bg-white">
          <p className="text-xs text-gray-600 mb-1">Tracking number</p>
          <p className="text-red-900 font-medium text-sm">
            {getTrackingNumber()}
          </p>
        </div>

        {/* Products Section */}
        <div className="px-6 md:px-8 py-4 border-b border-gray-200 bg-white">
          <div className="space-y-3">
            {orderData.items && orderData.items.length > 0 ? (
              orderData.items.map((item, index) => (
                <div key={item._id || index} className="flex gap-4">
                  <img 
                    src={item.image || "/Images/jewellery/Ring-gold-1.png"}
                    alt={item.name}
                    className="w-16 h-12 object-cover flex-shrink-0 rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1 text-base">{item.name || 'Product'}</h3>
                    <div className="text-gray-600 text-sm space-y-1">
                      <p>Price: ₹{(item.price || 0).toLocaleString()}</p>
                      <p>Quantity: {item.quantity || 1}</p>
                      {item.color && <p>Color: {item.color}</p>}
                      {item.size && <p>Size: {item.size}</p>}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-gray-900 text-base">
                      ₹{((item.price || 0) * (item.quantity || 1)).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-gray-500">
                No items in this order
              </div>
            )}
          </div>
        </div>

        {/* Information Section */}
        <div className="px-6 md:px-8 py-4 bg-white rounded-b-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Shipping Address */}
            <div>
              <h3 className="font-bold text-gray-900 mb-2 text-base">Shipping address</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {orderData.shippingAddress?.fullName || 'Customer'}<br />
                {orderData.shippingAddress?.street || 'Address not available'}<br />
                {orderData.shippingAddress?.city || ''}, {orderData.shippingAddress?.state || ''} - {orderData.shippingAddress?.zipCode || ''}<br />
                {orderData.shippingAddress?.country || 'India'}<br />
                Phone: {orderData.shippingAddress?.phone || 'Not provided'}
              </p>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="font-bold text-gray-900 mb-2 text-base">Contact information</h3>
              <p className="text-gray-700 text-sm mb-1">
                <a 
                  href={`mailto:${orderData.shippingAddress?.phone ? 'customer@example.com' : 'contact@eshop.com'}`} 
                  className="hover:underline transition-colors"
                >
                  {orderData.shippingAddress?.phone ? 'customer@example.com' : 'contact@eshop.com'}
                </a>
              </p>
              <p className="text-gray-700 text-sm mb-2">
                {orderData.shippingAddress?.phone || '9271021033'}
              </p>
            </div>

            {/* Combined Order Summary and Billing Address Box */}
            <div className="bg-[#FAF6EF] border border-amber-500 p-4 rounded">
              <div className="space-y-3">
                {/* Order Summary */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base">Order Summary</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Subtotal</span>
                      <span className="text-gray-900">₹{orderSummary.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Shipping Charges</span>
                      <span className="text-gray-900">₹{orderSummary.shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Total Discount</span>
                      <span className="text-gray-900">- ₹{orderSummary.discount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Tax estimate</span>
                      <span className="text-gray-900">₹{orderSummary.tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-gray-300 font-bold text-base">
                      <span className="text-gray-900">Amount Paid</span>
                      <span className="text-gray-900">₹{orderSummary.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Billing Address and Payment Information Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Billing Address */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Billing address</h3>
                    <p className="text-gray-700 text-xs leading-relaxed">
                      {orderData.shippingAddress?.fullName || 'Customer'}<br />
                      {orderData.shippingAddress?.street || 'Address not available'}<br />
                      {orderData.shippingAddress?.city || ''}, {orderData.shippingAddress?.state || ''}
                    </p>
                  </div>

                  {/* Payment Information */}
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Payment information</h3>
                    <div className="flex items-center gap-1 mb-1">
                      <div className={`${paymentMethodInfo.badgeColor} text-white text-xs font-bold px-1 py-0.5 rounded`}>
                        {paymentMethodInfo.badge}
                      </div>
                      <p className="text-gray-700 text-xs">
                        {paymentMethodInfo.text}
                      </p>
                    </div>
                    <p className="text-gray-700 text-xs">
                      Status: <span className="font-medium capitalize">{orderData.paymentStatus || 'pending'}</span>
                    </p>
                    <p className="text-gray-700 text-xs mt-1">
                      {paymentMethodInfo.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with Download Invoice and Shop More buttons */}
        <div className="px-6 md:px-8 py-4 border-t border-gray-200 bg-white rounded-b-lg">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Download Invoice Button - Left Side */}
            <button 
              onClick={handleDownloadInvoice}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium text-sm border border-gray-300 hover:border-gray-400 px-4 py-2 rounded transition-all duration-300 hover:bg-gray-50 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Invoice
            </button>

            {/* Shop More Button - Right Side */}
            <button 
              onClick={handleShopMore}
              className="flex items-center gap-2 text-gray-900 hover:text-gray-700 font-medium text-sm hover:underline transition-all duration-300 cursor-pointer"
            >
              Shop More
              <span className="text-base transition-transform duration-300 hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentStatusPage;