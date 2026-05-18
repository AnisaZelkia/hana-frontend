import axios from "axios";
import { storage } from "../utils/storage";

const BASE_URL = "http://localhost:8080/api";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await storage.getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export type ApiResponse<T> = {
  message: string;
  data: T;
  status: number;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginData = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  username: string;
  role: string;
};

export type LoginResponse = ApiResponse<LoginData>;

export type BalanceResponse = {
  accountNumber: string;
  accountName: string;
  balance: number;
};

export type TransferRequest = {
  targetAccountNumber: string;
  amount: number;
  note?: string;
};

export type Transaction = {
  id: string;
  transactionType: "TRANSFER_IN" | "TRANSFER_OUT" | "DEBIT" | "CREDIT";
  description: string;
  amount: number;
  transactionDate: string;
  targetAccountNumber?: string;
  sourceAccountNumber?: string;
  status?: string;
};

export const api = {
  async login(payload: LoginRequest) {
    const response = await apiClient.post<LoginResponse>("/auth/login", payload);
    return response.data;
  },

  async getBalance() {
    const response = await apiClient.get<ApiResponse<BalanceResponse>>(
      "/accounts/balance"
    );

    return response.data.data;
  },

  async transfer(payload: TransferRequest) {
    const response = await apiClient.post<ApiResponse<unknown>>(
      "/transactions/transfer",
      payload
    );

    return response.data;
  },

  async getTransactionHistory() {
    const response = await apiClient.get<ApiResponse<Transaction[]>>(
      "/transactions/history"
    );

    return response.data.data;
  },
};