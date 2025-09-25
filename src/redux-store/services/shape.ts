import { ShapeRes, ShapeResponse, IAddShape, IAddShapeResponse, IShapeDeleteRes } from '@/types/apps/shapeTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const shapeService = createApi({
  reducerPath: 'shapeService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllShape', 'getShape'],
  endpoints: builder => ({
    // Get all shapes
    getAllShapes: builder.query<ShapeResponse, void>({
      query: () => `/shapes/all-shapes`,
      providesTags: ['AllShape'],
      keepUnusedDataFor: 600
    }),
    // Add shape
    addShape: builder.mutation<IAddShapeResponse, FormData>({
      query: data => ({
        url: `/shapes/upload-shape`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['AllShape']
    }),
    // Delete shape
    deleteShape: builder.mutation<IShapeDeleteRes, string>({
      query: id => ({
        url: `/shapes/delete-shape/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['AllShape', 'getShape']
    }),
    // Edit shape
    editShape: builder.mutation<IAddShapeResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/shapes/update-shape/${id}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: ['AllShape', 'getShape']
    }),
    // Get single shape
    getShape: builder.query<ShapeRes, string>({
      query: id => `/shapes/single-shape/${id}`,
      providesTags: ['getShape']
    })
  })
});

// Export hooks
export const {
  useGetAllShapesQuery,
  useAddShapeMutation,
  useDeleteShapeMutation,
  useEditShapeMutation,
  useGetShapeQuery
} = shapeService;
