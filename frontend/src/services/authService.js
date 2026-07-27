import api from "./api";

export const register = async (user) => {
  const response = await api.post("/auth/register", user);
  return response.data;
};

export const login = async (user) => {
  const response = await api.post("/auth/login", user);
  return response.data;
};