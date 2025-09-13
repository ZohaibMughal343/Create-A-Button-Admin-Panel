import {
  CategoryRes,
  CategoryResponse,
  IAddCategory,
  IAddCategoryResponse,
  ICategoryDeleteRes
} from '@/types/apps/shapeCategoryTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const shapeCategoryService = createApi({
  reducerPath: 'shapeCategoryService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllShapeCategory', 'getShapeCategory'],
  endpoints: builder => ({
    // Get all shape categories
    getAllShapeCategories: builder.query<CategoryResponse, void>({
      query: () => `/shape-categories/`,
      providesTags: ['AllShapeCategory'],
      keepUnusedDataFor: 600
    }),
    // Add shape category
    addShapeCategory: builder.mutation<IAddCategoryResponse, IAddCategory>({
      query(data: IAddCategory) {
        console.log(data);

        return {
          url: `/shape-categories/`,
          method: 'POST',
          body: data
        };
      },
      invalidatesTags: ['AllShapeCategory', 'getShapeCategory']
    }),
    // Delete shape category
    deleteShapeCategory: builder.mutation<ICategoryDeleteRes, string>({
      query(id: string) {
        return {
          url: `/shape-categories/${id}`,
          method: 'DELETE'
        };
      },
      invalidatesTags: ['AllShapeCategory', 'getShapeCategory']
    }),
    // Edit shape category
    editShapeCategory: builder.mutation<IAddCategoryResponse, { id: string; data: Partial<CategoryRes> }>({
      query({ id, data }) {
        return {
          url: `/shape-categories/${id}`,
          method: 'PUT',
          body: data
        };
      },
      invalidatesTags: ['AllShapeCategory', 'getShapeCategory']
    }),
    // Get single shape category
    getShapeCategory: builder.query<CategoryRes, string>({
      query: id => `/shape-categories/${id}`,
      providesTags: ['getShapeCategory']
    })
  })
});

export const {
  useGetAllShapeCategoriesQuery,
  useAddShapeCategoryMutation,
  useDeleteShapeCategoryMutation,
  useEditShapeCategoryMutation,
  useGetShapeCategoryQuery
} = shapeCategoryService;
