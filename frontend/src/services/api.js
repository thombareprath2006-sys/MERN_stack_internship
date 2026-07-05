import axios from "axios";
const API = axios.create({ baseURL: "http://localhost:3000/api" });
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers["x-auth-token"] = token;
  return config;
});
export const fetchProducts = () => API.get("/products");
export const createProduct = (product) => API.post("/products", product);
export const updateProduct = (id, product) =>
  API.put(`/products/${id}`, product);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const fetchProductById = (id) => API.get(`/products/${id}`);
export const loginUser = (email, password) => {
  return API.post("/auth/login", { email, password });
};
export const registerUser = (email, password) => {
  return API.post("/auth/register", { email, password });
};
