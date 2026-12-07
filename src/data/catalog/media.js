const MEDIA_LIBRARY = [
  "/products/media/catalogue-01.webp",
  "/products/media/catalogue-02.webp",
  "/products/media/catalogue-03.webp",
  "/products/media/catalogue-04.webp",
  "/products/media/catalogue-05.webp",
  "/products/media/catalogue-06.webp",
  "/products/media/catalogue-07.webp",
  "/products/media/catalogue-08.webp",
  "/products/media/catalogue-09.webp",
  "/products/media/catalogue-10.webp",
  "/products/media/catalogue-11.webp",
  "/products/media/catalogue-12.webp",
  "/products/media/catalogue-13.webp",
  "/products/media/catalogue-14.webp",
  "/products/media/catalogue-15.webp",
  "/products/media/concept-hero.webp",
  "/products/media/concept-card.webp",
  "/products/media/concept-macro.webp",
  "/products/media/gemini-01.webp",
  "/products/media/gemini-02.webp",
];

export const ZMI_HERO_MEDIA = "/products/media/zmi-hero.webp";

export function mediaForRecord(record) {
  const bulletinNumber = Number.parseInt(String(record.bulletinId || "").replace(/\D/g, ""), 10);
  const index = Number.isFinite(bulletinNumber)
    ? bulletinNumber % MEDIA_LIBRARY.length
    : Math.abs(String(record.slug || "").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)) % MEDIA_LIBRARY.length;
  const primary = MEDIA_LIBRARY[index];
  const secondary = MEDIA_LIBRARY[(index + 7) % MEDIA_LIBRARY.length];
  return [primary, secondary];
}

export { MEDIA_LIBRARY };
