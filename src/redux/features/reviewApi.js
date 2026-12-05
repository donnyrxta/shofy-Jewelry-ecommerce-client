import { apiSlice } from "../api/apiSlice";

export const reviewApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addReview: builder.mutation({ queryFn: async () => ({ error: { status: 410, data: "Reviews are not available for this catalogue" } }) }),
  }),
});

export const { useAddReviewMutation } = reviewApi;
