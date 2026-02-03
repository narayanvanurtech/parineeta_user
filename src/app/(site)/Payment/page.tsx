"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { initiatePayment } from '@/app/api/payment.api';
import { getOrderById } from '@/app/api/order.api';

// ✅ Add TypeScript interfaces for payment responses
interface PaymentData {
  orderId: string;
  amount: number;
  paymentMethod: string;
  addressId: string;
  currency?: string;
  customer?: {
    email: string;
    name: string;
    phone: string;
  };
  products?: any[];
  shippingInfo?: any;
}

interface PaymentResult {
  success: boolean;
  message?: string;
  order?: any;
  orderId?: string;
  paymentId?: string;
  paymentUrl?: string;
  data?: {
    paymentUrl?: string;
  };
}

interface CartItem {
  _id?: string;
  id?: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  description?: string;
}

const PaymentPage = () => {
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [totalPayable, setTotalPayable] = useState(0);
  const router = useRouter();

  const shippingCharges = 5.00; // Fixed shipping

  // ✅ Add function to fetch order details
  const fetchOrderDetails = async (orderId: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error('No token found');
        return null;
      }

      console.log('🔄 Fetching order details for:', orderId);
      const orderDetails = await getOrderById(orderId, token);
      console.log('✅ Order details fetched:', orderDetails);
      
      return orderDetails;
    } catch (error) {
      console.error('❌ Error fetching order details:', error);
      return null;
    }
  };

  // ✅ Helper function to calculate totals properly
  const calculateTotals = (items: any[]) => {
    console.log('💰 Calculating totals for items:', items);
    
    // Calculate subtotal from items
    const calculatedSubtotal = items.reduce((sum: number, item: any) => {
      // Ensure price and quantity are numbers
      const price = parseFloat(item.price) || 0;
      const quantity = parseInt(item.quantity) || 1;
      const lineTotal = price * quantity;
      
      console.log(`📊 Item: ${item.name}, Price: ${price}, Qty: ${quantity}, Line Total: ${lineTotal}`);
      return sum + lineTotal;
    }, 0);
    
    console.log('📊 Calculated subtotal:', calculatedSubtotal);
    
    // Calculate tax (10% of subtotal)
    const calculatedTax = calculatedSubtotal * 0.10;
    
    // Calculate total payable
    const calculatedTotalPayable = calculatedSubtotal + shippingCharges + calculatedTax;
    
    console.log('📊 Final calculations:', {
      subtotal: calculatedSubtotal,
      shipping: shippingCharges,
      tax: calculatedTax,
      total: calculatedTotalPayable
    });
    
    return {
      subtotal: calculatedSubtotal,
      tax: calculatedTax,
      totalPayable: calculatedTotalPayable
    };
  };

  // Load order data and cart items on component mount
  useEffect(() => {
    const loadPaymentData = async () => {
      console.log('🔍 Starting payment data load...');
      
      const storedOrderId = localStorage.getItem('orderId');
      const storedAddressId = localStorage.getItem('selectedAddressId');
      const storedOrderData = localStorage.getItem('orderData');
      const storedPaymentItems = localStorage.getItem('paymentItems');
      
      console.log('📋 Available localStorage:', {
        storedOrderId,
        storedAddressId,
        hasOrderData: !!storedOrderData,
        hasPaymentItems: !!storedPaymentItems
      });

      // ✅ CRITICAL: Ensure orderId is set
      if (storedOrderId) {
        setOrderId(storedOrderId);
        console.log('✅ OrderId set:', storedOrderId);
      } else {
        console.error('❌ No orderId found');
        alert('No order found. Please create an order first.');
        router.push('/address');
        return;
      }

      // ✅ Try to load items from multiple sources
      let loadedItems = [];
      
      // 1. Try paymentItems first (from address page)
      if (storedPaymentItems) {
        try {
          loadedItems = JSON.parse(storedPaymentItems);
          console.log('✅ Loaded from paymentItems:', loadedItems);
        } catch (error) {
          console.error('❌ Error parsing paymentItems:', error);
        }
      }
      
      // 2. Try orderData if paymentItems not available
      if (loadedItems.length === 0 && storedOrderData) {
        try {
          const orderData = JSON.parse(storedOrderData);
          if (orderData.items && orderData.items.length > 0) {
            loadedItems = orderData.items;
            console.log('✅ Loaded from orderData:', loadedItems);
          }
        } catch (error) {
          console.error('❌ Error parsing orderData:', error);
        }
      }
      
      // 3. Try to fetch fresh data from API
      if (loadedItems.length === 0) {
        console.log('🔄 No items in storage, fetching from API...');
        const freshOrderData = await fetchOrderDetails(storedOrderId!);
        if (freshOrderData && freshOrderData.items) {
          loadedItems = freshOrderData.items;
          console.log('✅ Loaded from API:', loadedItems);
          
          // Save for future
          localStorage.setItem('orderData', JSON.stringify(freshOrderData));
        }
      }

      // ✅ Set items and calculate totals
     if (loadedItems.length > 0) {
  console.log(
    "🔍 Item prices check:",
    loadedItems.map((item: any, index: number) => ({
      index,
      name: item?.name,
      price: item?.price,
      priceType: typeof item?.price,
      quantity: item?.quantity,
      lineTotal:
        (parseFloat(item?.price) || 0) *
        (parseInt(item?.quantity) || 1),
    }))
  );

        
        setCartItems(loadedItems);
        
        // Calculate totals
        const totals = calculateTotals(loadedItems);
        setSubtotal(totals.subtotal);
        setTax(totals.tax);
        setTotalPayable(totals.totalPayable);
        setTotalAmount(totals.totalPayable); // For backward compatibility
        
        console.log('✅ Totals set:', {
          subtotal: totals.subtotal,
          tax: totals.tax,
          totalPayable: totals.totalPayable,
          itemsCount: loadedItems.length
        });
      }
       else {
        console.warn('⚠️ No items found in any storage location');
        alert('No order items found. Please create a new order.');
        router.push('/address');
      }

      console.log('✅ Final payment page state:', {
        orderId: storedOrderId,
        addressId: storedAddressId,
        cartItemsCount: loadedItems.length,
        subtotal,
        totalPayable
      });
    };

    loadPaymentData();
  }, [router]);

  // Function to handle Pay Now click
  const handlePayNow = async () => {
    console.log('🟡 Pay Now clicked');
    
    const currentOrderId = orderId || localStorage.getItem('orderId');
    const currentAddressId = localStorage.getItem('selectedAddressId');
    
    console.log('🔍 Validation check:', {
      currentOrderId,
      currentAddressId,
      selectedPayment,
      cartItemsCount: cartItems.length,
      totalPayable
    });

    // Check if values are valid
    if (!currentOrderId || currentOrderId.trim() === '') {
      console.error('❌ Order ID is empty or invalid');
      alert('Order ID is missing. Please create a new order.');
      router.push('/address');
      return;
    }

    if (!currentAddressId || currentAddressId.trim() === '') {
      console.error('❌ Address ID is empty or invalid');
      alert('Address ID is missing. Please select an address again.');
      router.push('/address');
      return;
    }

    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    if (cartItems.length === 0) {
      alert('No items in order');
      return;
    }

    if (totalPayable <= 0) {
      alert('Invalid order amount');
      return;
    }

    try {
      setLoading(true);
      
      const token = localStorage.getItem("token");
      if (!token) {
        alert('Please login again');
        router.push('/auth/login');
        return;
      }

      console.log('💰 Processing payment for order:', currentOrderId);
      console.log('💳 Amount to pay:', totalPayable);

    // ✅ Prepare payment data - match what your backend expects
    const paymentRequestData = {
      orderId: currentOrderId.trim(),
      paymentMethod: selectedPayment,
      amount: totalPayable, // Make sure amount is included
      addressId: currentAddressId.trim()
    };

      console.log('📤 Sending payment request:', JSON.stringify(paymentRequestData, null, 2));

      // ✅ Call the payment API
      const paymentResult = await initiatePayment(paymentRequestData);
      
      console.log('✅ Payment API response:', paymentResult);

      if (paymentResult.success) {
        localStorage.setItem('paymentMethod', selectedPayment);
        localStorage.setItem('paymentAmount', totalPayable.toString());
        
        if (selectedPayment === 'cod') {
          console.log('📦 COD order created successfully');
          localStorage.setItem('paymentStatus', 'pending');
          // Store complete order data
          localStorage.setItem('completeOrderData', JSON.stringify({
            orderId: currentOrderId,
            items: cartItems,
            totalAmount: totalPayable,
            shippingAddress: currentAddressId,
            paymentMethod: selectedPayment
          }));
          router.push('/Payment-status?status=success&method=cod&orderId=' + currentOrderId);
        } else if (paymentResult.paymentUrl) {
          console.log('🔀 Redirecting to payment gateway');
          window.location.href = paymentResult.paymentUrl;
        } else if (paymentResult.data?.paymentUrl) {
          console.log('🔀 Redirecting to payment gateway (nested URL)');
          window.location.href = paymentResult.data.paymentUrl;
        } else {
          console.log('✅ Payment initiated successfully');
          localStorage.setItem('paymentStatus', 'initiated');
          router.push('/Payment-status?status=initiated&orderId=' + currentOrderId);
        }
      } else {
        throw new Error(paymentResult.message || paymentResult.error || 'Payment initiation failed');
      }
    } catch (error: any) {
      console.error('❌ Payment error:', error);
      
      let errorMessage = 'Payment failed. Please try again.';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert(`Payment failed: ${errorMessage}`);
      
      // If it's an order/address issue, redirect to address page
      if (errorMessage.includes('Order ID') || errorMessage.includes('Address ID')) {
        router.push('/address');
      }
    } finally {
      setLoading(false);
    }
  };

  // Debug function to check localStorage
  const debugLocalStorage = () => {
    console.log('🔍 Full localStorage debug:', {
      orderId: localStorage.getItem('orderId'),
      addressId: localStorage.getItem('selectedAddressId'),
      orderData: localStorage.getItem('orderData'),
      paymentItems: localStorage.getItem('paymentItems'),
      itemPrices: localStorage.getItem('itemPrices'),
      cartItems: localStorage.getItem('cartItems'),
      token: localStorage.getItem('token') ? 'Present' : 'Missing'
    });
  };

  // Function to manually refresh order data
  const refreshOrderData = async () => {
    const currentOrderId = orderId || localStorage.getItem('orderId');
    if (!currentOrderId) {
      alert('No order ID found');
      return;
    }

    setLoading(true);
    try {
      const freshOrderData = await fetchOrderDetails(currentOrderId);
      if (freshOrderData) {
        localStorage.setItem('orderData', JSON.stringify(freshOrderData));
        if (freshOrderData.items && freshOrderData.items.length > 0) {
          setCartItems(freshOrderData.items);
          
          // Recalculate totals
          const totals = calculateTotals(freshOrderData.items);
          setSubtotal(totals.subtotal);
          setTax(totals.tax);
          setTotalPayable(totals.totalPayable);
          setTotalAmount(totals.totalPayable);
          
          alert('Order data refreshed successfully!');
        }
      } else {
        alert('Failed to refresh order data');
      }
    } catch (error) {
      console.error('Error refreshing order data:', error);
      alert('Error refreshing order data');
    } finally {
      setLoading(false);
    }
  };

  // Debug function to check item prices
  const debugItemPrices = () => {
    console.log('🔍 Current cart items with prices:', cartItems.map((item, index) => ({
      index,
      name: item.name,
      price: item.price,
      priceType: typeof item.price,
      quantity: item.quantity,
      lineTotal: (parseFloat(item.price) || 0) * (parseInt(item.quantity) || 1)
    })));
    
    console.log('💰 Current totals:', {
      subtotal,
      shippingCharges,
      tax,
      totalPayable
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6EF] flex items-start justify-center py-6 px-4">
      <div className="max-w-6xl w-full p-6">
        {/* Header */}
        <h1 className="text-center text-[#8b4513] tracking-[0.3em] text-sm font-light mb-8">
          PAYMENT METHODS
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Cart Summary */}
          <div className="space-y-6">
            {/* Cart Summary Box with Golden Border */}
            <div className="border border-[#D4AF37] rounded-lg p-4 bg-[#FAF6EF]">
              <h2 className="text-xs font-semibold mb-4 tracking-wider uppercase text-gray-900">CART SUMMARY</h2>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal</span>
                  <span className="text-gray-900 font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 my-2"></div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 flex items-center gap-1">
                    Shipping charges
                    <span className="inline-flex items-center justify-center w-3 h-3 bg-gray-400 text-white rounded-full text-[10px]">i</span>
                  </span>
                  <span className="text-gray-900 font-medium">₹{shippingCharges.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 my-2"></div>
                
                <div className="flex justify-between">
                  <span className="text-gray-700">Total Amount</span>
                  <span className="text-gray-900 font-medium">₹{(subtotal + shippingCharges).toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 my-2"></div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 flex items-center gap-1">
                    Tax include (10%)
                    <span className="inline-flex items-center justify-center w-3 h-3 bg-gray-400 text-white rounded-full text-[10px]">i</span>
                  </span>
                  <span className="text-gray-900 font-medium">₹{tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t-2 border-gray-300 my-3"></div>
                
                <div className="flex justify-between font-semibold">
                  <span className="text-gray-900 text-sm">Total Payable</span>
                  <span className="text-gray-900 text-sm">₹{totalPayable.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* Product Summary with Golden Border */}
            <div className="border border-[#D4AF37] rounded-lg p-4 bg-[#FAF6EF]">
              <h2 className="text-xs font-semibold mb-4 tracking-wider uppercase text-gray-900">PRODUCT SUMMARY</h2>
              
              <div className="space-y-4">
                {cartItems.length > 0 ? (
                  cartItems.map((item, index) => {
                    // Ensure price is a valid number
                    const itemPrice = parseFloat(item.price) || 0;
                    const itemQuantity = parseInt(item.quantity) || 1;
                    const lineTotal = itemPrice * itemQuantity;
                    
                    return (
                      <React.Fragment key={item._id || item.id || index}>
                        <div className="flex gap-3 p-2 bg-[#FAF6EF] rounded-lg">
                          <img 
                            src={item.image || "/Images/jewellery/Ring-gold-1.png"}
                            alt={item.name}
                            className="w-16 h-12 object-cover rounded" 
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-xs mb-1 truncate">
                              {item.name || 'Product'}
                              {itemPrice === 0 && (
                                <span className="text-red-500 text-[10px] ml-2">(Price missing)</span>
                              )}
                            </h3>
                            <p className="text-[11px] text-gray-600 leading-relaxed line-clamp-2">
                              {item.description || "Product description"}
                            </p>
                            <div className="flex justify-between mt-1">
                              <p className="text-[11px] text-gray-500">Qty: {itemQuantity}</p>
                              <p className="text-[11px] text-gray-500">₹{itemPrice.toFixed(2)} each</p>
                            </div>
                          </div>
                          <div className="text-xs font-semibold whitespace-nowrap">
                            ₹{lineTotal.toFixed(2)}
                          </div>
                        </div>
                        {index < cartItems.length - 1 && <div className="border-t border-gray-200"></div>}
                      </React.Fragment>
                    );
                  })
                ) : (
                  <div className="text-center py-4 text-gray-500 text-sm">
                    No items in cart
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Payment Methods */}
          <div className="space-y-2">
            <div className="space-y-1">
              {/* Cash on Delivery */}
              <div 
                onClick={() => setSelectedPayment('cod')}
                className="flex items-center gap-3 p-2 cursor-pointer transition-all duration-200 rounded-lg hover:bg-gray-50"
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedPayment === 'cod' ? 'border-gray-800 bg-gray-800' : 'border-gray-400'
                }`}>
                  {selectedPayment === 'cod' && (
                    <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">Cash on Delivery</span>
                </div>
                <div className="text-[10px] bg-gray-100 text-gray-700 px-2 py-1 rounded font-medium">
                  COD
                </div>
              </div>

              <div className="border-t border-gray-100"></div>

              {/* Credit/Debit Card */}
              <div 
                onClick={() => setSelectedPayment('card')}
                className="flex items-center gap-3 p-2 cursor-pointer transition-all duration-200 rounded-lg hover:bg-gray-50"
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedPayment === 'card' ? 'border-gray-800 bg-gray-800' : 'border-gray-400'
                }`}>
                  {selectedPayment === 'card' && (
                    <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">Credit/Debit Card</span>
                </div>
                <div className="text-gray-600">💳</div>
              </div>

              <div className="border-t border-gray-100"></div>

              {/* UPI */}
              <div 
                onClick={() => setSelectedPayment('upi')}
                className="flex items-center gap-3 p-2 cursor-pointer transition-all duration-200 rounded-lg hover:bg-gray-50"
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedPayment === 'upi' ? 'border-gray-800 bg-gray-800' : 'border-gray-400'
                }`}>
                  {selectedPayment === 'upi' && (
                    <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">UPI</span>
                </div>
                <div className="text-[10px] bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">UPI</div>
              </div>

              <div className="border-t border-gray-100"></div>

              {/* Net Banking */}
              <div 
                onClick={() => setSelectedPayment('netbanking')}
                className="flex items-center gap-3 p-2 cursor-pointer transition-all duration-200 rounded-lg hover:bg-gray-50"
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  selectedPayment === 'netbanking' ? 'border-gray-800 bg-gray-800' : 'border-gray-400'
                }`}>
                  {selectedPayment === 'netbanking' && (
                    <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">Net Banking</span>
                </div>
                <div className="text-gray-600">🏦</div>
              </div>
            </div>

            <div className="border-t border-gray-200 mt-4 mb-2"></div>

            {/* Enhanced Debug Info */}
            <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
              <p className="text-xs text-yellow-800 mb-2">
                <strong>Debug Info:</strong><br />
                Order ID: {orderId || 'Not found'}<br />
                Address ID: {localStorage.getItem('selectedAddressId') || 'Not found'}<br />
                Items: {cartItems.length}, Subtotal: ₹{subtotal.toFixed(2)}<br />
                Total Payable: ₹{totalPayable.toFixed(2)}<br />
                Payment Method: {selectedPayment || 'Not selected'}
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={debugLocalStorage}
                  className="flex-1 bg-yellow-200 hover:bg-yellow-300 text-yellow-800 text-xs py-1 rounded transition-colors"
                >
                  Check Storage
                </button>
                <button 
                  onClick={debugItemPrices}
                  className="flex-1 bg-green-200 hover:bg-green-300 text-green-800 text-xs py-1 rounded transition-colors"
                >
                  Check Prices
                </button>
                <button 
                  onClick={refreshOrderData}
                  disabled={loading}
                  className="flex-1 bg-blue-200 hover:bg-blue-300 text-blue-800 text-xs py-1 rounded transition-colors disabled:bg-gray-200"
                >
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
            </div>

            {/* Pay Now Button */}
            <button 
              onClick={handlePayNow}
              disabled={loading || !orderId || cartItems.length === 0 || !localStorage.getItem('selectedAddressId')}
              className="w-full bg-[#7d1f1f] hover:bg-[#6a1a1a] text-white py-2.5 text-xs font-semibold rounded transition-colors duration-200 shadow hover:shadow-md cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  PROCESSING...
                </>
              ) : (
                `Pay Now - ₹${totalPayable.toFixed(2)}`
              )}
            </button>

            <div className="border-t border-gray-200 mt-4 mb-3"></div>

            {/* Security Notice */}
            <div className="text-center">
              <p className="text-[10px] text-gray-500 flex items-center justify-center gap-1">
                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                Your payment information is secure and encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;