import { CategoryImage } from './categoryImage.ts';

export type Category = {
  id: number;
  name: string;
  title: string;
  rank: number;
  image: CategoryImage;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type CategoriesResponse = {
  data: Category[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};
