
// src/app/api/productFilter.api.ts
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api"; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Product type
export interface Product {
  _id: string;
  name: string;
  price: number;
  size: string;
  color?: string;
  images: string[];
  category?: string;
}

// ✅ Filter Products by Size AND Color
export const getProductsBySizeAndColor = async (size: string, color: string): Promise<Product[]> => {
  try {
    const response = await api.get(`/products?size=${size}&color=${color}`);
    return response.data.products;
  } catch (error: any) {
    console.error("Error fetching products by size and color:", error.message);
    throw error;
  }
};

// ✅ Filter Products by Size only
export const getProductsBySize = async (size: string): Promise<Product[]> => {
  try {
    const response = await api.get(`/products?size=${size}`);
    return response.data.products;
  } catch (error: any) {
    console.error("Error fetching products by size:", error.message);
    throw error;
  }
};

// ✅ Filter Products by Color only
export const getProductsByColor = async (color: string): Promise<Product[]> => {
  try {
    const response = await api.get(`/products?color=${color}`);
    return response.data.products;
  } catch (error: any) {
    console.error("Error fetching products by color:", error.message);
    throw error;
  }
};

// ✅ Optional Mock Data
export const mockProducts: Product[] = [
  { _id: "1", name: "Cotton Kurti", price: 599, size: "M", color: "Red", images: ["/img1.jpg"] },
  { _id: "2", name: "Silk Saree", price: 1299, size: "L", color: "Blue", images: ["/img2.jpg"] },
  { _id: "3", name: "T-Shirt", price: 499, size: "S", color: "Green", images: ["/img3.jpg"] },
  { _id: "4", name: "Chiffon Kurti", price: 699, size: "M", color: "Blue", images: ["/img4.jpg"] },
  { _id: "5", name: "Grey Dress", price: 3500, size: "M", color: "Grey", images: ["/Images/sarees/saree-9.jpg"] },
  { _id: "6", name: "Black Dress", price: 3200, size: "M", color: "Black", images: ["/Images/sarees/saree-2.jpg"] },
];

// ✅ Mock Filter by Size AND Color
export const getProductsBySizeAndColorMock = (size: string, color: string) => {
  return mockProducts.filter((p) => 
    p.size === size && p.color?.toLowerCase() === color.toLowerCase()
  );
};

// ✅ Mock Filter by Size
export const getProductsBySizeMock = (size: string) => {
  return mockProducts.filter((p) => p.size === size);
};

// ✅ Mock Filter by Color
export const getProductsByColorMock = (color: string) => {
  return mockProducts.filter((p) => p.color?.toLowerCase() === color.toLowerCase());
};