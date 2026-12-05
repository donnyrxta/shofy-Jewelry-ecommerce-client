import { apiSlice } from "@/redux/api/apiSlice";

export const couponApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getOfferCoupons: builder.query({ query: () => "catalogue/empty", providesTags: ["Coupon"] }),
  }),
});

export const { useGetOfferCouponsQuery } = couponApi;
