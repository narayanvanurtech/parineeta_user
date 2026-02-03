
// app/api/cart.api.ts
import axios from "axios";
import { toast } from "sonner";

const API_BASE_URL = "http://localhost:5000/api";

/**
 * Add product to cart
 * @param productId - string
 * @param quantity - number
 * @param selectedSize - optional string
 * @param selectedColor - optional string
 */
export const addToCartAPI = async (
  productId: string,
  quantity: number = 1,
  selectedSize?: string,
  selectedColor?: string
) => {
  try {
    const token = localStorage.getItem("token");

    console.log("🔍 Add to Cart Call:");
    console.log("URL:", `${API_BASE_URL}/cart`);
    console.log("Product ID:", productId);
    console.log("Quantity:", quantity);
    console.log("Size:", selectedSize);
    console.log("Color:", selectedColor);

    if (!token) {
      return {
        success: false,
        error: "User not authenticated",
        status: 401
      };
    }

    const res = await axios.post(
      `${API_BASE_URL}/cart`,
      {
        productId,
        quantity,
        size: selectedSize,
        color: selectedColor,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ Added to cart:", res.data);
    return { success: true, data: res.data };

  } catch (error: any) {

    if (error.response) {
      return {
        success: false,
        status: error.response.status,
        error: error.response.data?.message || "Failed to add to cart",
      };
    }

    return {
      success: false,
      status: 0,
      error: "Network error",
    };
  }
};




// Get cart items
export const getCartAPI = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("🔍 Debug - Get Cart API Call:");
    console.log("URL:", `${API_BASE_URL}/cart`);
    console.log("Token exists:", !!token);

    if (!token) {
      return {
        success: false,
        error: "Authentication token not found",
        status: 401
      };
    }

    const res = await axios.get(`${API_BASE_URL}/cart`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("✅ Get Cart Success:", res.data);
    return { success: true, data: res.data };

  } catch (error: any) {
    console.error("❌ Get Cart Error:", error);
    
    if (error.response) {
      return {
        success: false,
        error: error.response?.data?.message || error.response?.data?.error || "Failed to fetch cart",
        status: error.response.status,
        data: error.response.data
      };
    } else if (error.request) {
      return {
        success: false,
        error: "No response from server",
        status: 0
      };
    } else {
      return {
        success: false,
        error: error.message || "Failed to fetch cart",
        status: 0
      };
    }
  }
};

// Update cart item quantity
interface UpdateCartPayload {
  quantity?: number;
  sizeId?: string;
}

export const updateCartAPI = async (cartItemId: string, payload: UpdateCartPayload) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return { success: false, error: "Authentication token not found", status: 401 };
    }

    const res = await axios.put(
      `${API_BASE_URL}/cart/update/${cartItemId}`,
      payload, // ✅ send both quantity & sizeId
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log(res)
    return { success: true, data: res.data };
  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.error || "Failed to update cart",
      status: error.response?.status,
    };
  }
};



// Remove item from cart
export const removeFromCartAPI = async (cartItemId: string) => {
  console.log("cartitemId",cartItemId)
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return { success: false, error: "Authentication token not found", status: 401 };
    }

    const res = await axios.delete(`${API_BASE_URL}/cart/remove/${cartItemId}`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 10000,
    });

    console.log("✅ Remove from Cart Success:", res.data.message);
    toast.success(  res.data.message ||"Cart Removed Successfully !" )
    return { success: true, data: res.data };

  } catch (error: any) {
    toast.error("❌ Remove from Cart Error:", error);

    if (error.response) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to remove from cart",
        status: error.response.status
      };
    } else if (error.request) {
      return { success: false, error: "No response from server", status: 0 };
    } else {
      return { success: false, error: error.message || "Failed to remove from cart", status: 0 };
    }
  }
};
// Clear entire cart
export const clearCartAPI = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return { success: false, error: "Authentication token not found", status: 401 };
    }

    const res = await axios.delete(`${API_BASE_URL}/cart/clear`, {
      headers: { Authorization: `Bearer ${token}` },
      timeout: 10000,
    });

    toast.success(res.data.message)
    return { success: true, data: res.data };

  } catch (error: any) {
    return {
      success: false,
      error: error.response?.data?.message || "Failed to clear cart",
      status: error.response?.status,
    };
  }
};


// Add to cart using POST /cart/add (backend route)
export const addToCartNewAPI = async (productId: string, quantity: number = 1) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return {
        success: false,
        error: "Authentication token not found",
        status: 401
      };
    }

    // ✅ ADD DEBUG LOGS TO SEE THE VALUES
    console.log("🔍 addToCartNewAPI called with:", { 
      productId, 
      quantity, 
      productIdType: typeof productId,
      quantityType: typeof quantity
    });

    // ✅ Validate that productId and quantity are not empty
    if (!productId || productId.trim() === '') {
      console.error("❌ Product ID is empty or invalid:", productId);
      return {
        success: false,
        error: "Product ID is required",
        status: 400
      };
    }

    if (!quantity || quantity < 1) {
      console.error("❌ Quantity is invalid:", quantity);
      return {
        success: false,
        error: "Valid quantity is required",
        status: 400
      };
    }

    const res = await axios.post(
      `${API_BASE_URL}/cart/add`,
      { 
        productId: productId, 
        quantity: quantity 
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("✅ Add to cart successful:", res.data.message);
    return { success: true, data: res.data };

  } catch (error: any) {
    console.error("❌ Add to Cart API Error:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    return {
      success: false,
      error: error.response?.data?.message || "Failed to add to cart",
      status: error.response?.status,
    };
  }
};


