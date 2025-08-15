import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import { HomeCard } from '../types/homeCards.ts';
import { CategoriesResponse, Category } from '../types/category.ts';
import { mapCategoriesResponse, mapHomeCardResponse } from '../utils/apiMapper.ts';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummy-api-jtg6bessta-ey.a.run.app' }),
  endpoints: build => ({
    getCategories: build.query<Category[], void>({
      query: () => 'getCategories',
      transformResponse: (res: CategoriesResponse) => mapCategoriesResponse(res),
    }),
    getArticles: build.query<HomeCard[], void>({
      query: () => 'getQuestions',
      transformResponse: (res: unknown) => mapHomeCardResponse(res),
    }),
  }),
});

export const { useGetCategoriesQuery, useGetArticlesQuery } = api;
