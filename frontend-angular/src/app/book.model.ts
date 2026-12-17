export interface Book {
  _id?: string;
  title: string;
  author: string;
  isbn?: string;
  category: string;
  publishedYear?: number | null;
  copies: number;
  availableCopies: number;
  description?: string;
}
