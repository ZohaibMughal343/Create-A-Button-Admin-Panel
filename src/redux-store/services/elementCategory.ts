import {
  CategoryRes,
  CategoryResponse,
  IAddCategory,
  IAddCategoryResponse,
  ICategoryDeleteRes
} from '@/types/apps/elementCategoryTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const elementCategoryService = createApi({
  reducerPath: 'elementCategoryService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllElementCategory', 'getElementCategory'],
  endpoints: builder => ({
    // Get all element categories
    getAllElementCategories: builder.query<CategoryResponse, void>({
      query: () => `/element-categories/`,
      providesTags: ['AllElementCategory'],
      keepUnusedDataFor: 600
    }),
    // Add element category
    addElementCategory: builder.mutation<IAddCategoryResponse, IAddCategory>({
      query(data: IAddCategory) {
        console.log(data);

        return {
          url: `/element-categories/`,
          method: 'POST',
          body: data
        };
      },
      invalidatesTags: ['AllElementCategory', 'getElementCategory']
    }),
    // Delete element category
    deleteElementCategory: builder.mutation<ICategoryDeleteRes, string>({
      query(id: string) {
        return {
          url: `/element-categories/${id}`,
          method: 'DELETE'
        };
      },
      invalidatesTags: ['AllElementCategory', 'getElementCategory']
    }),
    // Edit element category
    editElementCategory: builder.mutation<IAddCategoryResponse, { id: string; data: Partial<CategoryRes> }>({
      query({ id, data }) {
        return {
          url: `/element-categories/${id}`,
          method: 'PUT',
          body: data
        };
      },
      invalidatesTags: ['AllElementCategory', 'getElementCategory']
    }),
    // Get single element category
    getElementCategory: builder.query<CategoryRes, string>({
      query: id => `/element-categories/${id}`,
      providesTags: ['getElementCategory']
    })
  })
});

export const {
  useGetAllElementCategoriesQuery,
  useAddElementCategoryMutation,
  useDeleteElementCategoryMutation,
  useEditElementCategoryMutation,
  useGetElementCategoryQuery
} = elementCategoryService;
