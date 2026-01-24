import { FeedbackRes, FeedbackResponse, IAddFeedback, IAddFeedbackResponse, IFeedbackDeleteRes } from '@/types/apps/feedbackTypes';

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuthRedirect } from '@/utils/baseQuery';

export const feedbackService = createApi({
    reducerPath: 'feedbackService',
    baseQuery: baseQueryWithAuthRedirect,
    // ✅ Declare tag types used in providesTags/invalidatesTags
    tagTypes: ['AllFeedback', 'getFeedback'],
    endpoints: builder => ({
        // Get all feedbacks
        getAllFeedbacks: builder.query<FeedbackResponse, void>({
            query: () => `/feedback`,
            providesTags: ['AllFeedback'],
            keepUnusedDataFor: 600
        }),
        // Delete feedback
        deleteFeedback: builder.mutation<IFeedbackDeleteRes, string>({
            query: id => ({
                url: `/feedback/${id}`,
                method: 'DELETE'
            }),
            invalidatesTags: ['AllFeedback', 'getFeedback']
        }),
        // Get single feedback
        getFeedback: builder.query<FeedbackRes, string>({
            query: id => `/feedback/${id}`,
            providesTags: ['getFeedback']
        }),
        sendPreviewEmail: builder.mutation<void, { to: string; feedbackId: string }>({
            query: ({ to, feedbackId }) => ({
                url: `/feedback/send-preview-email`,
                method: 'POST',
                body: { to, feedbackId }
            })
        })
    })
});

// Export hooks
export const {
    useGetAllFeedbacksQuery,
    useAddFeedbackMutation,
    useDeleteFeedbackMutation,
    useEditFeedbackMutation,
    useGetFeedbackQuery,
    useSendPreviewEmailMutation
} = feedbackService;
