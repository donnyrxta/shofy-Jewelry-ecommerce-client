import { apiSlice } from "../api/apiSlice";

export const brandApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getActiveBrands: builder.query({ query: () => "catalogue/brands" }),
  }),
});

export const { useGetActiveBrandsQuery } = brandApi;
