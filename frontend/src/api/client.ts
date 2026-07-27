const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getToken() {
  return localStorage.getItem("token");
}

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const token = getToken();

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
      ...options?.headers,
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("token");

    if (window.location.pathname !== "/login") {
      window.location.href = "/login";
    }

    throw new ApiError(
      401,
      "Your session has expired."
    );
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      response.statusText
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),

  post: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: <T>(path: string) =>
    request<T>(path, {
      method: "DELETE",
    }),
};

export function registerUser(data: {
  email: string;
  username: string;
  password: string;
}) {
  return apiClient.post(
    "/api/v1/auth/register",
    data
  );
}

export function loginUser(data: {
  email: string;
  password: string;
}) {
  return apiClient.post<{
    access_token: string;
    token_type: string;
  }>("/api/v1/auth/login", data);
}

export function getTransactions() {
  return apiClient.get(
    "/api/v1/transactions/"
  );
}

export function createTransaction(transaction: {
  title: string;
  amount: number;
  category: string;
  transaction_type: string;
}) {
  return apiClient.post(
    "/api/v1/transactions/",
    transaction
  );
}

export function updateTransaction(
  transactionId: string,
  transaction: {
    title: string;
    amount: number;
    category: string;
    transaction_type: string;
  }
) {
  return apiClient.put(
    `/api/v1/transactions/${transactionId}`,
    transaction
  );
}

export function deleteTransaction(
  transactionId: string
) {
  return apiClient.delete(
    `/api/v1/transactions/${transactionId}`
  );
}

export function deleteAllTransactions() {
  return apiClient.delete(
    "/api/v1/transactions/all"
  );
}

/* ===========================
   USER SETTINGS
=========================== */

export type UserSettings = {
  id: string;
  email: string;
  username: string;
  full_name: string;
  currency: string;
  budget_alerts: boolean;
  monthly_reports: boolean;
  ai_recommendations: boolean;
  created_at: string;
};

export function getCurrentUser() {
  return apiClient.get<UserSettings>(
    "/api/v1/users/me"
  );
}

export function updateCurrentUser(data: {
  full_name: string;
  currency: string;
  budget_alerts: boolean;
  monthly_reports: boolean;
  ai_recommendations: boolean;
}) {
  return apiClient.put<UserSettings>(
    "/api/v1/users/me",
    data
  );
}
export type Budget = {
  id: string;
  category: string;
  monthly_limit: number;
  amount_spent: number;
  remaining: number;
  percent_used: number;
  is_over_budget: boolean;
  created_at: string;
};

export function getBudgets() {
  return apiClient.get<Budget[]>(
    "/api/v1/budgets/"
  );
}

export function createBudget(data: {
  category: string;
  monthly_limit: number;
}) {
  return apiClient.post<Budget>(
    "/api/v1/budgets/",
    data
  );
}

export function updateBudget(
  budgetId: string,
  data: {
    category: string;
    monthly_limit: number;
  }
) {
  return apiClient.put<Budget>(
    `/api/v1/budgets/${budgetId}`,
    data
  );
}

export function deleteBudget(budgetId: string) {
  return apiClient.delete(
    `/api/v1/budgets/${budgetId}`
  );
}