import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api"; 

export interface Address {
  _id?: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  country: string;
 zipCode: string;
}

// Helper to get token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("User not logged in");
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
};

// ✅ Add new address
export const addAddress = async (address: Address) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/address`, address, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error: any) {
    console.error("Add address error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Get all addresses
export const getAddresses = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/address`, {
      headers: getAuthHeaders(),
    });
    return response.data.addresses; 
  } catch (error: any) {
    console.error("Get addresses error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Update address by ID
export const updateAddress = async (id: string, address: Address) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/address/${id}`, address, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error: any) {
    console.error("Update address error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Delete address by ID
export const deleteAddress = async (id: string) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/address/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error: any) {
    console.error("Delete address error:", error.response?.data || error.message);
    throw error;
  }
};

// ✅ Set default address
export const setDefaultAddress = async (id: string) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/address/${id}/default`, {}, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error: any) {
    console.error("Set default address error:", error.response?.data || error.message);
    throw error;
  }
};
// getaddress by id
export const getAddressById = async (addressId: string, token: string) => {
  try {
    const response = await fetch(`/api/address/${addressId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch address');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching address:', error);
    throw error;
  }
};



