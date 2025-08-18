import { FontRes, FontResponse, IAddFont, IAddFontResponse, IFontDeleteRes } from '@/types/apps/fontTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const fontService = createApi({
  reducerPath: 'fontService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllFont', 'getFont'],
  endpoints: builder => ({
    // Get all Fonts
    getAllFonts: builder.query<FontResponse, void>({
      query: () => `/fonts/all-fonts`,
      providesTags: ['AllFont'],
      keepUnusedDataFor: 600
    }),
    // Add font
    addFont: builder.mutation<IAddFontResponse, FormData>({
      query: data => ({
        url: `/fonts/upload-font`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['AllFont']
    }),
    // Delete font
    deleteFont: builder.mutation<IFontDeleteRes, string>({
      query: id => ({
        url: `/fonts/delete-font/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['AllFont', 'getFont']
    }),
    // Edit font
    editFont: builder.mutation<IAddFontResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/fonts/update-font/${id}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: ['AllFont', 'getFont']
    }),
    // Get single font
    getFont: builder.query<FontRes, string>({
      query: id => `/fonts/get-single-font/${id}`,
      providesTags: ['getFont']
    })
  })
});

// Export hooks
export const { useGetAllFontsQuery, useAddFontMutation, useDeleteFontMutation, useEditFontMutation, useGetFontQuery } =
  fontService;
