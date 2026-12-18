import { collections } from "./collections.js";
import { publicReliefMaps, pricedReliefMaps } from "./relief-maps.js";
import { toShofyProduct } from "./product-schema.js";

const products = publicReliefMaps.map(toShofyProduct);

export function getCatalogueProducts() {
  return products;
}

export function getCatalogueProduct(id) {
  return products.find((product) => product._id === id || product.slug === id);
}

export function getCatalogueProductsByBulletin(bulletinId) {
  return products.filter((product) => product.bulletinId.toLowerCase() === String(bulletinId).toLowerCase());
}

export function getRelatedCatalogueProducts(id) {
  const product = getCatalogueProduct(id);
  if (!product) return [];
  const area = product.area.toLowerCase();
  const score = (candidate) => (candidate.area.toLowerCase() === area ? 100 : candidate.area.toLowerCase().includes(area) || area.includes(candidate.area.toLowerCase()) ? 50 : 0) + (candidate.children === product.children ? 20 : 0) + (candidate.province === product.province && product.province !== "Zimbabwe" ? 3 : 0);
  return products.filter((candidate) => candidate._id !== product._id).sort((a,b) => score(b)-score(a)).slice(0,4);
}

export function getCatalogueCollections() {
  return collections.map((collection) => ({
    ...collection,
    products: collection.products.map((record) => toShofyProduct(record)),
  }));
}

export function searchCatalogue(query = "") {
  const needle = query.trim().toLowerCase().replace(/\bbulletin\s*(?:no\.?)?\s*b?\s*(\d+)\b/g, "b$1");
  if (!needle) return products;
  const tokens = needle.replace(/\bb[ -]+(\d+)/g, "b$1").split(/[\s,]+/).filter(Boolean);
  return products.filter(product => {
    const text = [product.title, product.description, product.children, product.copy?.sourceSubject, ...product.tags].join(" ").toLowerCase();
    return tokens.every(token => /^b\d+$/.test(token)
      ? product.bulletinId.toLowerCase() === token
      : text.includes(token));
  });
}

export function getPricedCatalogueProducts() {
  return pricedReliefMaps.map(toShofyProduct);
}

export function resolveCatalogueRequest(url) {
  const path = typeof url === "string" ? url : url?.url ?? "";
  if (path === "catalogue/all") return { data: getCatalogueProducts() };
  if (path.startsWith("catalogue/search?")) {
    const query = new URLSearchParams(path.split("?", 2)[1]).get("q") ?? "";
    return { data: searchCatalogue(query) };
  }
  if (path.startsWith("catalogue/product/")) {
    return getCatalogueProduct(path.split("/").pop() ?? "") ?? null;
  }
  if (path.startsWith("catalogue/related/")) {
    return { data: getRelatedCatalogueProducts(path.split("/").pop() ?? "") };
  }
  if (path === "catalogue/collections") return { result: getCatalogueCollections() };
  if (path === "catalogue/brands") return { data: [{ _id: "zmi-relief-maps", name: "ZMI Relief Maps" }] };
  if (path === "catalogue/empty") return { data: [] };
  return null;
}
