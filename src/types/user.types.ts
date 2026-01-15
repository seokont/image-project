export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age?: number | null;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserCreate {
  firstName: string;
  lastName: string;
  email: string;
  age?: number;
  isActive?: boolean;
}

export interface IUserUpdate {
  firstName?: string;
  lastName?: string;
  email?: string;
  age?: number;
  isActive?: boolean;
}

export interface IUserFilter {
  email?: string;
  firstName?: string;
  lastName?: string;
  isActive?: boolean;
  age?: {
    min?: number;
    max?: number;
  };
}

export interface IUserResponse {
  success: boolean;
  message: string;
  data?: IUser | IUser[];
  error?: string;
  count?: number;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}