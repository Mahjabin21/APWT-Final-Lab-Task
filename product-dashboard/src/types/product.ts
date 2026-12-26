// Same field names as the Products entity in the NestJS backend.
// price is a decimal column, so the API sends it as text ("1499.99").
// GET /products does not select createdAt, so it is optional here.
export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number | string;
  stock: number;
  category: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt: string;
};

// Body for POST / PUT / PATCH. Never id, createdAt or updatedAt.
export type ProductPayload = {
  name?: string;
  description?: string | null;
  price?: number;
  stock?: number;
  category?: string;
  isActive?: boolean;
};

// Form inputs always hold text, so price and stock are strings here.
export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};
