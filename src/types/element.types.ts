export interface IElement {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  scale: number;
  props: string;
  meta?: string;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IElementCreate {
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  scale: number;
  props: string;
  meta?: string;
  userId: string;
  isActive?: boolean;
}

export interface IElementUpdate {
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  scale: number;
  props: string;
  meta?: string;
  email: string;
  age?: number;
  isActive?: boolean;
}

export interface IElementFilter {
  type?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  opacity?: number;
  scale?: number;
  props?: string;
  meta?: string;
  userId?: string;
}

export interface IElementResponse {
  success: boolean;
  message: string;
  data?: IElement | IElement[];
  error?: string;
  count?: number;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}
