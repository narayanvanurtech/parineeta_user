
import axios from 'axios';
import { getToken } from './auth.api';

const API_BASE_URL = "http://localhost:5000/api";

// =============================
// Get orders for the logged-in user
// =============================
export const getUserOrders = async () => {
  try {
    const token = getToken();
    if (!token) throw new Error('User is not authenticated');

    const response = await axios.get(`${API_BASE_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error || error.message);
    }
    throw error;
  }
};

// =============================
// Create Order
// =============================
export const createOrder = async (orderData: any) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderData),
    });

    const responseData = await res.json();
    console.log('🔍 createOrder API Response:', responseData); // Add this line
    
    return responseData;
  } catch (error) {
    return { success: false, message: "Network error" };
  }
};




export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
  occasion: string;
  color: string;
  description?: string;
  inStock?: boolean;
  stockQuantity?: number;
}

export const getProductById = async (productId: string): Promise<Product> => {
  try {
    const token = getToken();

    const response = await axios.get(`${API_BASE_URL}/products/${productId}`, {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          }
        : { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
      throw new Error(errorMessage);
    }
    throw error;
  }
}; 




//order id  // utils/api.js or a similar helper file

// utils/api.ts
// In your order.api.ts file
// /app/api/order.api.ts
export const getOrderById = async (orderId: string, token?: string) => {
  if (!orderId) throw new Error("No orderId provided");

  const res = await fetch(`/api/orders/${orderId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    const message = errorData?.message || `Failed to fetch order. HTTP ${res.status}`;
    throw new Error(message);
  }

  return res.json();
};

