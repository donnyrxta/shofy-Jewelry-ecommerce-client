import { publicReliefMaps } from "./relief-maps.js";

export const collections = Array.from(new Set(publicReliefMaps.map((record) => record.collection)))
  .sort()
  .map((name) => ({
    _id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    parent: name,
    products: publicReliefMaps.filter((record) => record.collection === name),
  }));
