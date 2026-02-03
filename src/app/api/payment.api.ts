// payment.api.ts
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const initiatePayment = async ({
  orderId,
  paymentMethod,
  addressId
}: {
  orderId: string;
  paymentMethod: string;
  addressId: string;
}) => {
  try {
    const token = localStorage.getItem("token");
    
    console.log('🔧 Payment API - Request details:', {
      url: `${API_URL}/payments/initiate`,
      orderId,
      orderIdLength: orderId?.length,
      addressId, 
      addressIdLength: addressId?.length,
      paymentMethod,
      hasToken: !!token
    });

    const requestBody = {
      orderId: orderId?.trim(), // Ensure values are trimmed
      paymentMethod,
      addressId: addressId?.trim()
    };

    console.log('🔧 Payment API - Request body:', JSON.stringify(requestBody, null, 2));

    const response = await axios.post(
      `${API_URL}/payments/initiate`,
      requestBody,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        timeout: 10000 // 10 second timeout
      }
    );

    console.log('🔧 Payment API - Response:', response.data);
    return response.data;

  } catch (err: any) {
    console.error("❌ Payment API - Detailed Error:", {
      status: err.response?.status,
      statusText: err.response?.statusText,
      data: err.response?.data,
      message: err.message,
      config: {
        url: err.config?.url,
        data: err.config?.data
      }
    });
    
    const errorMessage = err.response?.data?.error || err.response?.data?.message || err.message || "Failed to initiate payment";
    throw new Error(errorMessage);
  }
};


//check statsu

export const checkPaymentStatusAPI = async (orderId: string) => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(
      `${API_URL}/payments/status/${orderId}`, // ✅ Matches backend route
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("🔧 checkPaymentStatusAPI response:", response.data);
    return response.data;

  } catch (err: any) {
    console.error("❌ checkPaymentStatusAPI Error:", err.response?.data || err);
    throw new Error(
      err.response?.data?.message || "Failed to check payment status"
    );
  }
};

