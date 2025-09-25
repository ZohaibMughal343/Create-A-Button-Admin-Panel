import {
  IntegrationRes,
  IntegrationResponse,
  IAddIntegration,
  IAddIntegrationResponse,
  IIntegrationDeleteRes
} from '@/types/apps/integrationTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const integrationService = createApi({
  reducerPath: 'integrationService',
  baseQuery: baseQueryWithAuthRedirect,
  // ✅ Declare tag types used in providesTags/invalidatesTags
  tagTypes: ['AllIntegration', 'getIntegration'],
  endpoints: builder => ({
    // Get all categories
    getAllIntegrations: builder.query<IntegrationResponse, void>({
      query: () => `/integrations`,
      providesTags: ['AllIntegration'],
      keepUnusedDataFor: 600
    }),
    // Add integration
    addIntegration: builder.mutation<IAddIntegrationResponse, IAddIntegration>({
      query: data => ({
        url: `/integrations`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['AllIntegration']
    }),
    // Delete integration
    deleteIntegration: builder.mutation<IIntegrationDeleteRes, string>({
      query: id => ({
        url: `/integrations/delete/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['AllIntegration', 'getIntegration']
    }),
    // Edit integration
    editIntegration: builder.mutation<IAddIntegrationResponse, { id: string; data: Partial<IAddIntegration> }>({
      query: ({ id, data }) => ({
        url: `/integrations/${id}`,
        method: 'PATCH',
        body: data
      }),
      invalidatesTags: ['AllIntegration', 'getIntegration']
    }),
    // Get single integration
    getIntegration: builder.query<IntegrationRes, string>({
      query: id => `/integrations/${id}`,
      providesTags: ['getIntegration']
    })
  })
});

// Export hooks
export const {
  useGetAllIntegrationsQuery,
  useAddIntegrationMutation,
  useDeleteIntegrationMutation,
  useEditIntegrationMutation,
  useGetIntegrationQuery
} = integrationService;
