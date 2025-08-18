import { ImageRes, ImageResponse, IAddImage, IAddImageResponse, IImageDeleteRes } from '@/types/apps/imageTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const imageService = createApi({
  reducerPath: 'imageService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllImage', 'getImage'],
  endpoints: builder => ({
    // Get all images
    getAllImages: builder.query<ImageResponse, void>({
      query: () => `/imagegallary/all-images`,
      providesTags: ['AllImage'],
      keepUnusedDataFor: 600
    }),
    // Add image
    addImage: builder.mutation<IAddImageResponse, FormData>({
      query: formData => ({
        url: `/imagegallary/upload-gallary-image`,
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['AllImage']
    }),
    // Delete image
    deleteImage: builder.mutation<IImageDeleteRes, string>({
      query: id => ({
        url: `/imagegallary/delete-image/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['AllImage', 'getImage']
    }),
    // Edit image
    editImage: builder.mutation<IAddImageResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/imagegallary/update-image/${id}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: ['AllImage', 'getImage']
    }),
    // Get single image
    getImage: builder.query<ImageRes, string>({
      query: id => `/imagegallary/get/${id}`,
      providesTags: ['getImage']
    })
  })
});

// Export hooks
export const {
  useGetAllImagesQuery,
  useAddImageMutation,
  useDeleteImageMutation,
  useEditImageMutation,
  useGetImageQuery
} = imageService;
