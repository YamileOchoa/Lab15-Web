export interface Category {
  id: number;
  nombre: string;
}

export interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  imageUrl?: string;
  CategoryId?: number;
  category?: Category;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: number;
  nombre: string;
  email: string;
  rol: 'CUSTOMER' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
  rol: 'CUSTOMER' | 'ADMIN';
  nombre: string;
}
