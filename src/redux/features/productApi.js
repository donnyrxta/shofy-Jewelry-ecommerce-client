import { apiSlice } from "../api/apiSlice";

export const productApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAllProducts: builder.query({ query: () => "catalogue/all", providesTags: ["Products"] }),
    getProductType: builder.query({ query: ({ query = "" } = {}) => `catalogue/search?${query}`, providesTags: ["ProductType"] }),
    getOfferProducts: builder.query({ query: () => "catalogue/empty", providesTags: ["OfferProducts"] }),
    getPopularProductByType: builder.query({ query: () => "catalogue/all", providesTags: ["PopularProducts"] }),
    getTopRatedProducts: builder.query({ query: () => "catalogue/empty", providesTags: ["TopRatedProducts"] }),
    getProduct: builder.query({ query: (id) => `catalogue/product/${id}`, providesTags: (result, error, arg) => [{ type: "Product", id: arg }] }),
    getRelatedProducts: builder.query({ query: (id) => `catalogue/related/${id}`, providesTags: (result, error, arg) => [{ type: "RelatedProducts", id: arg }] }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetProductTypeQuery,
  useGetOfferProductsQuery,
  useGetPopularProductByTypeQuery,
  useGetTopRatedProductsQuery,
  useGetProductQuery,
  useGetRelatedProductsQuery,
} = productApi;
