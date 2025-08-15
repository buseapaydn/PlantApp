import { HomeCard } from '../types/homeCards.ts';
import { CategoriesResponse, Category } from '../types/category.ts';

export const mapCategoriesResponse = (res: CategoriesResponse): Category[] => {
  return [...(res?.data ?? [])].sort((a, b) => a.rank - b.rank);
};

export const mapHomeCardResponse = (input: unknown): HomeCard[] => {
  const arr = Array.isArray(input)
    ? (input as HomeCard[])
    : (input as {data?: HomeCard[]})?.data ?? [];

  return [...arr].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};
