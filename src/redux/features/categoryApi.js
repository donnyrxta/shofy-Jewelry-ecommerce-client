import { apiSlice } from "../api/apiSlice";

export const categoryApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    addCategory: builder.mutation({ queryFn: async () => ({ data: null }) }),
    getShowCategory: builder.query({ query: () => "catalogue/collections" }),
    getProductTypeCategory: builder.query({ query: () => "catalogue/collections" }),
  }),
});

export const { useAddCategoryMutation, useGetProductTypeCategoryQuery, useGetShowCategoryQuery } = categoryApi;
