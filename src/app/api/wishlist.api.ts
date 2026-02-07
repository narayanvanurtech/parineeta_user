
// app/api/wishlist.api.ts
import axios from "axios";
import { getToken } from './auth.api';

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


// ✅ Get Wishlist Items
export const getWishlist = async () => {
  try {
    const res = await api.get("/wishlist");

    // Normalize response
    return {
      success: true,
      wishlist:
        res.data.wishlist ||
        res.data.items ||
        (Array.isArray(res.data) ? res.data : [])
    };

  } catch (error: any) {
    console.error("Error fetching wishlist:", error.response?.data || error);
    return { success: false, wishlist: [] };
  }
};





// ➕ Add to Wishlist
export const addToWishlistAPI = async (productId: string) => {
  try {
    const res = await api.post("/wishlist/add", { productId });
    return { success: true, data: res.data };
  } catch (error: any) {
    return { 
      success: false,
      error: error.response?.data?.message || "Failed to add to wishlist"
    };
  }
};



// ❌ Remove from Wishlist - COMPLETELY IGNORE "NOT FOUND" ERRORS
export const removeFromWishlistAPI = async (productId: string) => {
  try {
    const res = await api.delete(`/wishlist/remove-by-product/${productId}`);
    return { success: true, data: res.data };
  } catch (error: any) {
    if (error.response?.data?.error === "Wishlist item not found") {
      return { success: true, data: { message: "Item already removed" } };
    }
    return {
      success: false,
      error:
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to remove from wishlist",
    };
  }
};


// ❤️ Check If In Wishlist
export const isInWishlistAPI = async (productId: string) => {
  try {
    const res = await api.get(`/wishlist/check/${productId}`);

    // Normalize output for safety
    if (typeof res.data === "boolean") return res.data;
    if (typeof res.data?.inWishlist === "boolean") return res.data.inWishlist;
    if (res.data?.exists !== undefined) return res.data.exists;
    if (res.data?.success !== undefined) return res.data.success;

    return false;
  } catch (error) {
    return false; 
  }
};

// Move wishlist item to cart

export const moveWishlistItemToCart = async (id: string) => {
  try {
    console.log('🔄 Moving product to cart:', id);
    
    const response = await api.post(`/wishlist/move-to-cart/${id}`, {});
    
    console.log('✅ Move to cart successful:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ moveWishlistItemToCart error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message
    });
    
    return { 
      success: false, 
      error: error.response?.data?.error || error.message 
    };
  }
};

export const removeAllWishlist = async ()=>{
 try {
 
    
    const response = await api.delete(`wishlist/clear`);
    
    console.log('All Wishlist product deleted successfully ', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ moveWishlistItemToCart error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message
    });
    
    return { 
      success: false, 
      error: error.response?.data?.error || error.message 
    };
  }
}








