// src/api/client.ts
import axios from "axios";

export const authApi = axios.create({
  baseURL: "http://localhost:4000/api/auth",
  withCredentials: true,
});

export const userApi = axios.create({
  baseURL: "http://localhost:4000/api/users",
  withCredentials: true,
});
