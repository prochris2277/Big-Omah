import { apiClient } from "@/api/client";

export async function login(credentials) {
  return apiClient("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export async function getUserById(id) {
  return apiClient(`/users/${id}`);
}

export async function getAllUsers() {
  return apiClient("/users");
}
