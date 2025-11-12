
export enum Category {
  VEGETABLES = 'Vegetables',
  FISH = 'Fish',
  SPICES = 'Spices',
  DALS = 'Dals',
  RICE = 'Rice',
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: Category;
  imageUrl: string;
  createdAt: string;
}
