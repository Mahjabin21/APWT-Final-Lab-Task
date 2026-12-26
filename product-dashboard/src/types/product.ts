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

export type ProductPayload = {
  name?: string;
  description?: string | null;
  price?: number;
  stock?: number;
  category?: string;
  isActive?: boolean;
};

export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};
