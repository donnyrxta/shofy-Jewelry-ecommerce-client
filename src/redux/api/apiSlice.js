import { createApi } from "@reduxjs/toolkit/query/react";
import { resolveCatalogueRequest } from "@/data/catalog/catalogue-adapter";

const localCatalogueBaseQuery = async ({ url }) => {
  const data = resolveCatalogueRequest(url);
  if (data === null) return { error: { status: 404, data: "Catalogue endpoint not found" } };
  return { data };
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: localCatalogueBaseQuery,
  endpoints: () => ({}),
  tagTypes: ["Products", "Coupon", "Product", "RelatedProducts", "UserOrder", "UserOrders", "ProductType", "OfferProducts", "PopularProducts", "TopRatedProducts"],
});
