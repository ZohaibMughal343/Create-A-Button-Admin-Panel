import { ElementRes, ElementResponse, IAddElement, IAddElementResponse, IElementDeleteRes } from '@/types/apps/elementTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const elementService = createApi({
  reducerPath: 'elementService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllElement', 'getElement'],
  endpoints: builder => ({
    // Get all elements
    getAllElements: builder.query<ElementResponse, void>({
      query: () => `/elements/all-elements`,
      providesTags: ['AllElement'],
      keepUnusedDataFor: 600
    }),
    // Add element
    addElement: builder.mutation<IAddElementResponse, FormData>({
      query: data => ({
        url: `/elements/upload-element`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['AllElement']
    }),
    // Delete element
    deleteElement: builder.mutation<IElementDeleteRes, string>({
      query: id => ({
        url: `/elements/delete-element/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['AllElement', 'getElement']
    }),
    // Edit element
    editElement: builder.mutation<IAddElementResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/elements/update-element/${id}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: ['AllElement', 'getElement']
    }),
    // Get single element
    getElement: builder.query<ElementRes, string>({
      query: id => `/elements/single-element/${id}`,
      providesTags: ['getElement']
    })
  })
});

// Export hooks
export const {
  useGetAllElementsQuery,
  useAddElementMutation,
  useDeleteElementMutation,
  useEditElementMutation,
  useGetElementQuery
} = elementService;
