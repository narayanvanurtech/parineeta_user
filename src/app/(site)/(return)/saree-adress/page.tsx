
"use client";
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { addAddress, updateAddress, deleteAddress, getAddresses, setDefaultAddress } from '@/app/api/address.api';
import { createOrder, getOrderById } from '@/app/api/order.api'; 

interface CartItem {
  _id?: string;
  productId?: string;
  product?: string;
  id?: string;
  name?: string;
  productName?: string;
  price?: number | string;
  Price?: number | string;
  PRICE?: number | string;
  productPrice?: number | string;
  itemPrice?: number | string;
  amount?: number | string;
  quantity?: number;
  image?: string;
  productImage?: string;
  description?: string;
}

interface TransformedItem {
  product: string;
  quantity: number;
  price: number;
}


interface Address {
  _id?: string;
  id?: number;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  addressType?: string;
  isDefault?: boolean;
}

interface NewAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  addressType: string;
  isDefault: boolean;
}

interface OrderItem {
  product: string;
  quantity: number;
  price: number;
  name?: string;
  image?: string;
}

interface BuyNowOrderData {
  productId: string;
  productName: string;
  price: number;
  originalPrice: number;
  discount: number;
  quantity: number;
  color: string;
  size: string;
  totalAmount: number;
  image: string;
  category: string;
  occasion: string;
  description: string;
  items: OrderItem[];
  fromCart?: boolean;
  cartItemId?: string;
}
interface PaymentItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
}


const MyAddressPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [newAddress, setNewAddress] = useState<NewAddress>({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    country: 'India',
    zipCode: '',
    addressType: 'home',
    isDefault: false
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [showAllAddresses, setShowAllAddresses] = useState(false);
  const [orderSource, setOrderSource] = useState<'cart' | 'buyNow'>('cart');
  const [buyNowData, setBuyNowData] = useState<BuyNowOrderData | null>(null);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

  // Load addresses and check for order data from Buy Now
  useEffect(() => {
    const loadData = async () => {
      await loadAddressesFromAPI();
      checkForBuyNowData();
    };
    loadData();
  }, []);

  // Set selected address when addresses load
  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddress = addresses.find(addr => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddressId(defaultAddress._id || null);
      } else {
        setSelectedAddressId(addresses[0]._id || null);
      }
    }
  }, [addresses]);

  const checkForBuyNowData = () => {
    const orderDataParam = searchParams.get('orderData');
    if (orderDataParam) {
      try {
        const orderData: BuyNowOrderData = JSON.parse(decodeURIComponent(orderDataParam));
        console.log('📦 Order data from Buy Now:', orderData);
        setBuyNowData(orderData);
        setOrderSource('buyNow');
        
        // Store in localStorage as backup
        localStorage.setItem('buyNowOrderData', orderDataParam);
      } catch (error) {
        console.error('Error parsing order data:', error);
      }
    } else {
      // Check if we have cart items
      const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
      if (cartItems.length > 0) {
        setOrderSource('cart');
      }
    }
  };

  const loadAddressesFromAPI = async () => {
    try {
      setLoading(true);
      const apiAddresses = await getAddresses();
      console.log('API Response - getAddresses:', apiAddresses);
      
      const transformedAddresses: Address[] = apiAddresses.map((addr: any) => ({
        _id: addr._id,
        id: addr._id,
        fullName: addr.fullName,
        phone: addr.phone,
        street: addr.street,
        city: addr.city,
        state: addr.state,
        country: addr.country || 'India',
        zipCode: addr.zipCode,
        addressType: addr.addressType || 'home',
        isDefault: addr.isDefault || false
      }));
      
      setAddresses(transformedAddresses);
    } catch (error: any) {
      console.error('Failed to load addresses from API:', error);
      alert('Failed to load addresses: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  // Validate form fields
  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!newAddress.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!newAddress.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!newAddress.street.trim()) newErrors.street = 'Street address is required';
    if (!newAddress.city.trim()) newErrors.city = 'City is required';
    if (!newAddress.state.trim()) newErrors.state = 'State is required';
    if (!newAddress.zipCode.trim()) newErrors.zipCode = 'Zip code is required';

    // Phone validation
    if (newAddress.phone.trim() && !/^\d{10}$/.test(newAddress.phone.trim())) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    // Zip code validation
    if (newAddress.zipCode.trim() && !/^\d{5,6}$/.test(newAddress.zipCode.trim())) {
      newErrors.zipCode = 'Zip code must be 5 or 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddAddress = async () => {
    if (!validateForm()) {
      alert('Please fix the errors in the form');
      return;
    }

    setLoading(true);

    try {
      const apiData = {
        fullName: newAddress.fullName.trim(),
        phone: newAddress.phone.trim(),
        street: newAddress.street.trim(),
        city: newAddress.city.trim(),
        state: newAddress.state.trim(),
        country: newAddress.country.trim(),
        zipCode: newAddress.zipCode.trim(),
        addressType: newAddress.addressType,
        isDefault: newAddress.isDefault
      };

      console.log('Sending data to API:', apiData);

      const result = await addAddress(apiData);
      console.log('API Response:', result);
      
      await loadAddressesFromAPI();
      
      alert('Address added successfully!');
      resetForm();
    } catch (err: any) {
      console.error('Add address error:', err);
      const errorMessage = err.response?.data?.details?.[0] || err.response?.data?.error || err.message || 'Failed to add address';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setNewAddress({
      fullName: address.fullName,
      phone: address.phone,
      street: address.street,
      city: address.city,
      state: address.state,
      country: address.country,
      zipCode: address.zipCode,
      addressType: address.addressType || 'home',
      isDefault: address.isDefault || false
    });
    setShowAddForm(true);
    setErrors({});
  };

  const handleUpdateAddress = async () => {
    if (!editingAddress || !editingAddress._id) {
      alert('No address is being edited');
      return;
    }

    if (!validateForm()) {
      alert('Please fix the errors in the form');
      return;
    }

    setLoading(true);

    try {
      const apiData = {
        fullName: newAddress.fullName.trim(),
        phone: newAddress.phone.trim(),
        street: newAddress.street.trim(),
        city: newAddress.city.trim(),
        state: newAddress.state.trim(),
        country: newAddress.country.trim(),
        zipCode: newAddress.zipCode.trim(),
        addressType: newAddress.addressType,
        isDefault: newAddress.isDefault
      };

      console.log('Updating address with data:', apiData);

      await updateAddress(editingAddress._id, apiData);
      
      await loadAddressesFromAPI();
      
      alert('Address updated successfully!');
      resetForm();
    } catch (err: any) {
      console.error('Update address error:', err);
      const errorMessage = err.response?.data?.details?.[0] || err.response?.data?.error || err.message || 'Failed to update address';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingAddress(null);
    setNewAddress({
      fullName: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      country: 'India',
      zipCode: '',
      addressType: 'home',
      isDefault: false
    });
    setShowAddForm(false);
    setErrors({});
  };

  const handleRemoveAddress = async (id: number) => {
    if (addresses.length <= 1) {
      alert('You must have at least one address');
      return;
    }

    if (!confirm('Are you sure you want to remove this address?')) {
      return;
    }

    try {
      const addressToRemove = addresses.find(addr => addr.id === id);
      
      if (!addressToRemove?._id) {
        alert('Address ID not found');
        return;
      }

      await deleteAddress(addressToRemove._id);
      await loadAddressesFromAPI();
      
      alert('Address removed successfully!');
    } catch (err: any) {
      console.error('Delete address error:', err);
      alert(err.response?.data?.error || err.message || 'Failed to remove address');
    }
  };

  const handleSetDefault = async (id: number) => {
    try {
      const addressToSetDefault = addresses.find(addr => addr.id === id);
      
      if (!addressToSetDefault?._id) {
        alert('Address ID not found');
        return;
      }

      await setDefaultAddress(addressToSetDefault._id);
      await loadAddressesFromAPI();
      
      alert('Default address updated successfully!');
    } catch (err: any) {
      console.error('Set default address error:', err);
      alert(err.response?.data?.error || err.message || 'Failed to set default address');
    }
  };

 const handleInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  const { name, value } = e.target;

  let finalValue: any = value;

  // For checkbox input
  if (e.target instanceof HTMLInputElement && e.target.type === "checkbox") {
    finalValue = e.target.checked;
  }

  setNewAddress(prev => ({
    ...prev,
    [name]: finalValue
  }));

  if (errors[name]) {
    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));
  }
};


  const handleAddressSelect = (addressId: string) => {
    setSelectedAddressId(addressId);
  };

const handleNext = async () => {
  if (!addresses.length) {
    alert("Please add an address first");
    return;
  }

  if (!selectedAddressId) {
    alert("Please select a delivery address");
    return;
  }

  try {
    setLoading(true);

    const selectedAddress = addresses.find(addr => addr._id === selectedAddressId);
    if (!selectedAddress) {
      alert("Selected address not found");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("User not logged in");
      router.push("/auth/login");
      return;
    }

    let orderData;
    let itemsForPayment = [];

    // ⭐ BUY NOW FLOW - WITH PRICE FIX
    if (orderSource === 'buyNow' && buyNowData) {
      console.log('🛒 Processing Buy Now order:', buyNowData);
      
      // ✅ CRITICAL: Validate and ensure price exists
      const itemPrice = buyNowData.price || buyNowData.totalAmount || 0;
      const itemQuantity = buyNowData.quantity || 1;
      const calculatedTotal = itemPrice * itemQuantity;
      
      console.log('💰 Price validation:', {
        buyNowPrice: buyNowData.price,
        totalAmount: buyNowData.totalAmount,
        calculatedPrice: itemPrice,
        quantity: itemQuantity,
        calculatedTotal
      });

      // ✅ Create order with validated price
      orderData = {
        items: [{
          product: buyNowData.productId,
          quantity: itemQuantity,
          price: itemPrice
        }],
        shippingAddress: selectedAddress._id,
        totalAmount: buyNowData.totalAmount || calculatedTotal,
        paymentStatus: 'pending',
        orderStatus: 'confirmed'
      };

      // ✅ Prepare items for payment page with guaranteed price
      itemsForPayment = [{
        _id: buyNowData.productId,
        name: buyNowData.productName,
        price: itemPrice, // ✅ This is the key fix
        quantity: itemQuantity,
        image: buyNowData.image,
        description: buyNowData.description || buyNowData.productName
      }];

      // ✅ Store in localStorage
      localStorage.setItem('buyNowOrderData', JSON.stringify({
        ...buyNowData,
        price: itemPrice // Ensure price is set
      }));
      
    } else {
      // ⭐ CART CHECKOUT FLOW - WITH PRICE FIX
      const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
      if (!cartItems.length) {
        alert("Your cart is empty");
        router.push("/shoping-cart");
        return;
      }

      console.log('🛒 Raw cart items:', cartItems);

      // ✅ FIX: Handle multiple possible price field names
     const transformedItems = cartItems.map((item: any) => {

        // Try to find price in multiple possible fields
        const possiblePriceFields = ['price', 'Price', 'PRICE', 'productPrice', 'itemPrice', 'amount'];
        let foundPrice = 0;
        
        for (const field of possiblePriceFields) {
          if (item[field] !== undefined && item[field] !== null) {
            foundPrice = parseFloat(item[field]);
            break;
          }
        }
        
        // If no price found, log warning and use 0
        if (foundPrice === 0) {
          console.warn('⚠️ No price found for item:', item);
        }
        
        const quantity = parseInt(item.quantity) || 1;
        
        return {
          product: item._id || item.productId || item.product || item.id || '',
          quantity: quantity,
          price: foundPrice
        };
      });

      console.log('💰 Transformed cart items with prices:', transformedItems);

 const totalAmount: number = transformedItems.reduce(
  (sum: number, item: TransformedItem) => sum + item.price * item.quantity,
  0
);

    
      if (totalAmount <= 0) {
        console.error('❌ Invalid total amount:', totalAmount);
        alert('Cannot proceed with order. Please check item prices.');
        return;
      }

      orderData = {
        items: transformedItems,
        shippingAddress: selectedAddress._id,
        totalAmount: totalAmount,
        paymentStatus: 'pending',
        orderStatus: 'confirmed'
      };

      // ✅ Prepare payment items with proper price
     itemsForPayment = cartItems.map((item: CartItem) => {
  const possiblePriceFields = ['price', 'Price', 'PRICE', 'productPrice', 'itemPrice', 'amount'];
  let foundPrice = 0;

  for (const field of possiblePriceFields) {
    if (item[field as keyof CartItem] !== undefined && item[field as keyof CartItem] !== null) {
      foundPrice = parseFloat(String(item[field as keyof CartItem]));
      break;
    }
  }

  return {
    _id: item._id || item.productId || item.product || item.id || '',
    name: item.name || item.productName || 'Product',
    price: foundPrice,
    quantity: item.quantity || 1,
    image: item.image || item.productImage || '/default-image.jpg',
    description: item.description || ''
  };
});

    }

    console.log('📦 Final order data with prices:', {
      orderData,
      itemsForPayment,
      totalAmount: orderData.totalAmount
    });

    // ⭐ STEP 1: Create the order
    const orderResult = await createOrder(orderData);
    console.log('✅ Order creation response:', orderResult);

    if (orderResult.error) {
      throw new Error(orderResult.error || 'Failed to create order');
    }

    // Get order ID
    const orderId = orderResult?._id || orderResult?.orderId || orderResult?.order?._id || orderResult?.data?._id;

    if (!orderId) {
      throw new Error("Order ID missing in response.");
    }

    // ⭐ STEP 2: Store all data for payment page WITH PRICE
    localStorage.setItem("orderId", orderId);
    localStorage.setItem("selectedAddress", JSON.stringify(selectedAddress));
    localStorage.setItem("selectedAddressId", selectedAddress._id || '');
    localStorage.setItem("orderTotal", orderData.totalAmount.toString());
    
    // ✅ CRITICAL: Store items with guaranteed price
    localStorage.setItem("paymentItems", JSON.stringify(itemsForPayment));
    
    // ✅ Store complete order data
    localStorage.setItem("orderData", JSON.stringify({
      ...orderData,
      _id: orderId,
      items: itemsForPayment, // Use itemsForPayment which has proper structure
      shippingAddress: selectedAddress,
      totalAmount: orderData.totalAmount
    }));

    // ✅ Store source and price info
    // Store source and price info
localStorage.setItem("orderSource", orderSource);

localStorage.setItem(
  "itemPrices",
  JSON.stringify(
    itemsForPayment.map((item: PaymentItem) => ({
      id: item._id,
      price: item.price,
      name: item.name,
    }))
  )
);

console.log("💾 Saved to localStorage:", {
  orderId,
  itemsCount: itemsForPayment.length,
  totalAmount: orderData.totalAmount,
  itemPrices: itemsForPayment.map(
    (item: PaymentItem) => `${item.name}: ₹${item.price}`
  ),
});


    alert("Order created successfully! Redirecting to payment...");
    router.push("/Payment");

  } catch (err: any) {
    console.error("❌ Error creating order:", err);
    alert("Failed to create order: " + (err.message || 'Unknown error'));
  } finally {
    setLoading(false);
  }
};

  const toggleShowAllAddresses = () => {
    setShowAllAddresses(!showAllAddresses);
  };

  const initialAddressesCount = 1;
  const displayedAddresses = showAllAddresses 
    ? addresses 
    : addresses.slice(0, initialAddressesCount);
  const hasMoreAddresses = addresses.length > initialAddressesCount;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-3 md:p-6">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h1 className="text-xl font-normal tracking-widest mb-1">
                  SELECT DELIVERY ADDRESS
                </h1>
                <p className="text-xs text-gray-600">Choose where you want your order delivered</p>
                {orderSource === 'buyNow' && (
                  <p className="text-xs text-green-600 mt-1">
                    📦 Processing Buy Now order
                  </p>
                )}
              </div>
              <button 
                onClick={() => {
                  setShowAddForm(true);
                  setEditingAddress(null);
                  setNewAddress({
                    fullName: '',
                    phone: '',
                    street: '',
                    city: '',
                    state: '',
                    country: 'India',
                    zipCode: '',
                    addressType: 'home',
                    isDefault: false
                  });
                  setErrors({});
                }}
                className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-xs font-medium transition-colors mt-2 md:mt-0 cursor-pointer"
                disabled={loading}
              >
                + ADD NEW ADDRESS
              </button>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="bg-white border border-gray-200 rounded-sm p-4 mb-4 text-center">
                <p className="text-sm text-gray-600">Loading addresses...</p>
              </div>
            )}

            {/* Add/Edit Address Form */}
            {showAddForm && (
              <div className="bg-white border border-gray-200 rounded-sm p-4 mb-4">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  {editingAddress ? 'EDIT ADDRESS' : 'ADD NEW ADDRESS'}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  {/* Full Name */}
                  <div>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name *"
                      value={newAddress.fullName}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.fullName ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone Number *"
                      value={newAddress.phone}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Street Address */}
                  <div className="md:col-span-2">
                    <input
                      type="text"
                      name="street"
                      placeholder="Street Address *"
                      value={newAddress.street}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.street ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street}</p>}
                  </div>

                  {/* City */}
                  <div>
                    <input
                      type="text"
                      name="city"
                      placeholder="City *"
                      value={newAddress.city}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.city ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>

                  {/* State */}
                  <div>
                    <input
                      type="text"
                      name="state"
                      placeholder="State *"
                      value={newAddress.state}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.state ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>

                  {/* Country */}
                  <div>
                    <select
                      name="country"
                      value={newAddress.country}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 w-full"
                      disabled={loading}
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>

                  {/* Zip Code */}
                  <div>
                    <input
                      type="text"
                      name="zipCode"
                      placeholder="Zip Code *"
                      value={newAddress.zipCode}
                      onChange={handleInputChange}
                      className={`border rounded px-3 py-2 text-xs focus:outline-none focus:ring-1 w-full ${
                        errors.zipCode ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-amber-500'
                      }`}
                      required
                      disabled={loading}
                    />
                    {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
                  </div>

                  {/* Address Type */}
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-700 mb-2">Address Type</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs text-gray-700">
                        <input
                          type="radio"
                          name="addressType"
                          value="home"
                          checked={newAddress.addressType === 'home'}
                          onChange={handleInputChange}
                          className="text-amber-600 focus:ring-amber-500"
                          disabled={loading}
                        />
                        Home
                      </label>
                      <label className="flex items-center gap-2 text-xs text-gray-700">
                        <input
                          type="radio"
                          name="addressType"
                          value="work"
                          checked={newAddress.addressType === 'work'}
                          onChange={handleInputChange}
                          className="text-amber-600 focus:ring-amber-500"
                          disabled={loading}
                        />
                        Work
                      </label>
                      <label className="flex items-center gap-2 text-xs text-gray-700">
                        <input
                          type="radio"
                          name="addressType"
                          value="other"
                          checked={newAddress.addressType === 'other'}
                          onChange={handleInputChange}
                          className="text-amber-600 focus:ring-amber-500"
                          disabled={loading}
                        />
                        Other
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <label className="flex items-center gap-2 text-xs text-gray-700">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={newAddress.isDefault}
                      onChange={handleInputChange}
                      className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                      disabled={loading}
                    />
                    Set as Default Address
                  </label>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={editingAddress ? handleUpdateAddress : handleAddAddress}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 text-xs font-medium transition-colors disabled:bg-gray-400"
                    disabled={loading}
                  >
                    {loading ? 'PROCESSING...' : (editingAddress ? 'UPDATE ADDRESS' : 'SAVE ADDRESS')}
                  </button>
                  <button
                    onClick={resetForm}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 text-xs font-medium transition-colors disabled:bg-gray-400"
                    disabled={loading}
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            )}

            {/* Address Selection Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium text-gray-900">
                  SELECT DELIVERY ADDRESS ({addresses.length})
                </h2>
                {hasMoreAddresses && (
                  <button 
                    onClick={toggleShowAllAddresses}
                    className="text-amber-600 hover:text-amber-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {showAllAddresses ? 'VIEW LESS' : `VIEW ALL (${addresses.length})`}
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {displayedAddresses.length > 0 ? (
                  displayedAddresses.map((address) => (
                    <div 
                      key={address._id || address.id} 
                      className={`bg-white border rounded-sm p-3 relative cursor-pointer transition-all ${
                        selectedAddressId === address._id 
                          ? 'border-2 border-amber-500 bg-amber-50' 
                          : address.isDefault 
                            ? 'border-amber-200 hover:border-amber-300' 
                            : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleAddressSelect(address._id!)}
                    >
                      {/* Radio Button for Selection */}
                      <div className="absolute top-3 left-3">
                        <input
                          type="radio"
                          name="deliveryAddress"
                          checked={selectedAddressId === address._id}
                          onChange={() => handleAddressSelect(address._id!)}
                          className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                        />
                      </div>

                      <span className="absolute top-2 right-2 bg-amber-100 text-amber-800 px-2 py-1 text-xs font-medium capitalize">
                        {address.addressType}
                      </span>
                      
                      <div className="flex items-start justify-between mb-1 ml-6">
                        <h3 className="text-sm font-medium text-gray-900">
                          {address.fullName}
                        </h3>
                        {address.isDefault && (
                          <span className="bg-green-100 text-green-800 px-2 py-1 text-xs font-medium">
                            Default
                          </span>
                        )}
                      </div>
                      
                      <div className="text-xs text-gray-600 space-y-0.5 mb-2 ml-6">
                        <p className="leading-tight">{address.street}</p>
                        <p className="leading-tight">{address.city}, {address.state} - {address.zipCode}</p>
                        <p className="leading-tight">{address.country}</p>
                        <p className="mt-0.5 leading-tight">Phone: {address.phone}</p>
                      </div>
                      
                      <div className="flex gap-2 mt-3 ml-6">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditAddress(address);
                          }}
                          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-1.5 text-xs font-medium transition-colors disabled:bg-gray-400"
                          disabled={loading}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveAddress(address.id!);
                          }}
                          className="flex-1 bg-red-900 hover:bg-red-950 text-white py-1.5 text-xs font-medium transition-colors disabled:bg-gray-400"
                          disabled={loading || addresses.length <= 1}
                        >
                          Remove
                        </button>
                        {!address.isDefault && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSetDefault(address.id!);
                            }}
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-1.5 text-xs font-medium transition-colors disabled:bg-gray-400"
                            disabled={loading}
                          >
                            Set Default
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-8">
                    <p className="text-sm text-gray-500 mb-4">No addresses saved yet</p>
                    <button 
                      onClick={() => setShowAddForm(true)}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 text-xs font-medium transition-colors"
                    >
                      + ADD YOUR FIRST ADDRESS
                    </button>
                  </div>
                )}
              </div>

              {/* View More/Less Button at the bottom */}
              {hasMoreAddresses && (
                <div className="flex justify-center mt-4">
                  {/* <button 
                    onClick={toggleShowAllAddresses}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 text-xs font-medium transition-colors rounded-sm cursor-pointer"
                  >
                    {showAllAddresses ? 'VIEW LESS' : `VIEW MORE (${addresses.length - initialAddressesCount} more)`}
                  </button> */}
                </div>
              )}
            </div>

            {/* Next Button - Only show if there are addresses */}
            {addresses.length > 0 && (
              <div className="flex justify-end">
                <button 
                  onClick={handleNext}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-sm font-medium transition-colors duration-200 disabled:bg-gray-400 cursor-pointer"
                  disabled={loading || !selectedAddressId}
                >
                  {loading ? 'CREATING ORDER...' : 'PROCEED TO PAYMENT'}
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyAddressPage;