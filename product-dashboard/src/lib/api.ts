import axios from "axios";
import type { Product } from "@/types/product";

// One Axios instance for the whole app.
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
  timeout: 10000,
});

// The backend wraps every result: { message, data } or { message, count, data }.
// The product (or list of products) is inside "data".
export function extractData<T>(body: unknown): T {
  if (body !== null && typeof body === "object" && "data" in body) {
    return (body as { data: T }).data;
  }
  return body as T;
}

// Newest product first. The id grows with every new product,
// so the highest id is the newest one.
export function sortNewestFirst(products: Product[]): Product[] {
  return [...products].sort((a, b) => b.id - a.id);
}

// NestJS errors look like { statusCode, message, error }.
// For validation errors, message is an array (one text per broken DTO rule).
export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return ["Cannot reach the server. Is the backend running on port 4000?"];
    }
    const message = (
      error.response.data as { message?: string | string[] } | undefined
    )?.message;
    if (Array.isArray(message)) return message;
    if (typeof message === "string") return [message];
    return [`Request failed with status ${error.response.status}`];
  }
  return ["Something went wrong. Please try again."];
}
