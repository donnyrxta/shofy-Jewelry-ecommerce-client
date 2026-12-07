const tailoredNames = {
  "kwekwe-gold-belt": ["The Kwekwe, Raised", "A3 relief object · B20"],
  "great-dyke": ["The Dyke, Raised", "Great Dyke · B47"],
  "shamva-and-mazowe": ["Shamva & Mazowe, Side by Side", "Gold belts · B18"],
  "shamva": ["Shamva, Found Here", "Gold belt · B78"],
  "gwanda-gold-belt": ["Gwanda, Unredacted", "Gold belt · B24"],
  "gwanda": ["The Gwanda, Raised", "Gold belt · B36"],
  "hwange-coalfields": ["Hwange, Seams Not Stories", "Coalfields · B48"],
  "umvukwe-range": ["Umvukwe, Raised", "Gold belt · B16"],
  "makaha": ["Makaha, In the Hand", "Gold belt · B28"],
  "buchwa": ["Buchwa, In the Hand", "Relief object · B53"],
};

export function displayNameForRecord(record) {
  const tailored = tailoredNames[record.slug];
  if (tailored) return { displayTitle: tailored[0], displaySubtitle: `${record.area} · ${tailored[1]}` };
  return {
    displayTitle: `${record.area}, Raised`,
    displaySubtitle: `${record.area} · ${record.collection} · ${record.bulletinId}`,
  };
}
