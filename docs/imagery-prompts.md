# ZMI map-specific image production prompt library

**Coverage: 56 map editions × 6 independent prompt types = 336 production prompts, plus 56 derived thumbnails.** This is a source-locked production brief, not a set of generated product photographs. The catalogue's existing identity covers remain until an individual map passes the release gate.

## How to use this pack

- Human-readable list below; use its map identity block with the fidelity lock and selected shot. The JSON is the authoritative source of the prompt components and exact inventory checksums.
- Copy/export a fully expanded single prompt (with the exact candidate hashes, shot instructions and destination):

```bash
node scripts/imagery-prompts.mjs --map kwekwe-gold-belt --shot hero
node scripts/imagery-prompts.mjs --map battlefields-b76 --shot detail
node scripts/imagery-prompts.mjs --map great-dyke --shot lifestyle
node scripts/imagery-prompts.mjs --list
node scripts/imagery-prompts.mjs --format json
```

Running without a map/shot filter prints all 336 expanded prompts; use `--format json` to feed a production queue. The script is read-only and does not render, publish or upload. The human-readable catalogue, JSON and generator belong to this repository; do not commit the raw scans, DEM or private production files without clearance.

## Production method: exact geography first, image synthesis second

1. **Identity:** the catalogue slug and bulletin are the immutable product identifiers. Confirm the sheet title, page/panel, edition, SHA-256, exact geographic crop and orientation against the custodian. Inventory entries are candidates, not verified matches. There are 13 maps with multiple candidate files; B33 and B41 have explicit identity holds. Review all 56. Do not treat scan dimensions or DPI tags as true spatial resolution.
2. **Source preparation:** secure publication/derivative rights, DEM licence and attribution; georeference with documented CRS, control points, residual/error checks, crop polygon and orientation; produce an approved colour-managed texture (no automatic beautification). Only remove furniture in margins that are outside the approved crop. Never stretch a non-A3 sheet into an A3 rectangle: use an approved crop or approved blank margin, preserving physical scale and aspect.
3. **Exact terrain:** derive the elevation mesh from the verified DEM, not printed colours or generic text prompts. Record DEM/version, geographic bounds, horizontal scale, approved vertical exaggeration, mesh topology, UV registration, actual dimensions, base thickness, sidewall/edge, material and finish. Freeze this mesh and texture with version IDs and SHA-256 hashes. If absent, no true-relief render. A cleared flat source preview or existing clearly labelled reference card is the fallback.
4. **Renderer:** use the single approved model to produce viewpoint-specific product layers in a physically based renderer; retain linear masters and color-managed sRGB previews, exact camera/lighting settings, depth/normal passes and alpha masks. If actual photographs exist, use them instead and do not fabricate their content. Product model and image masks are immutable. For generative scene tools, provide the rendered masked product as protected foreground and use generation only for the surrounding environment; if protection cannot be guaranteed, generate the empty background and composite the renderer output deterministically.
5. **Calibration:** use `docs/premium-gate.md` as the visual contract. The canonical hero camera is 85 mm equivalent, 38° elevation, 20° azimuth off the long axis, upper-left key, warm `#F7F7F2`, slab 78–84% image width. Actual physical specification overrides proposed style; do not infer manufacturer specifications from concept imagery. The two executive-office concepts may be supplied to the model as aesthetic reference, never as ground truth.
6. **Release checks:** compare hero, ortho, macro and other views against the original registered source and same locked mesh. Inspect all at 100% and thumbnail scale; verify orientation and crop, exact registered contact placement, colors against proof, no artificial geometry, faithful finish, scale and context. Review sheet/panel identity, DEM and publication rights, attribution, caption, responsive crops and accessibility. Require named custodian/production sign-off, render ID, date, source/mesh/texture hashes, crop ID, camera, size, licence and QA record. A visually gorgeous but geographically incorrect map fails. Never expose private inputs or claim an illustrative render is a finished physical product photo.

### Fidelity lock (prepend to every shot)

Create an ultra-high-fidelity, physically plausible editorial product image of the exact supplied ZMI geological relief-map model. Treat the canonical GIS-derived mesh, approved georeferenced geological texture, actual product dimensions and manufacturer-approved geometry as immutable reference assets, not inspiration. Use immutable product pixels rendered by the 3D pipeline (or supplied orthographically matched product photograph); composite into a scene only with a protected mask. If the reference image is not already rendered at the requested viewpoint, obtain a new physically based render from the same mesh; do not ask a generative model to rotate or reconstruct geography. Preserve the exact map outline, crop, geological contacts, linework, palette, relative elevations, orientation, thickness, edge treatment and material. Terrain comes exclusively from a licensed DEM registered to the sheet; use only the approved vertical exaggeration. Keep geological colours as a map texture, never as elevation, ore abundance or physical strata. Remove only sheet furniture outside the approved map crop; intentional labels on the actual product must remain intact. Do not invent labels or redraw, extrapolate, inpaint or sharpen cartography. No invented mountains, rivers, roads, towns, mines, veins, rock textures, metallic glitter, crystals, fake geological data, mirror flips, distortion, or text; no unsupported certification, price, stock, logo or client identity. No model-generated map surface. Render physically plausible shadows, diffuse reflectance, unobtrusive ambient occlusion and subtle material microtexture only if confirmed by the production specification. If any source, rights, material or scale is unresolved, stop and output the missing prerequisite rather than an approximate geographic render. AI is limited to the environment/background; do not change the map pixels. Do not describe CGI as an actual product photograph.

## Six shot templates (append ONE to the map-specific brief)

### Catalogue hero / thumbnail master — `hero`

Create the catalogue-standard hero: matte rectangular relief slab per approved physical specification, raised terrain over the confirmed darker plain sidewall, floating-free grounded on seamless warm off-white #F7F7F2. Upper-left/north-west broad diffused key, understated right fill, neutral color calibration, soft believable short contact shadow. Use 85 mm full-frame equivalent lens, 38° elevation and 20° azimuth off the long axis, orthometrically disciplined perspective, slab 78–84% of frame width, all four corners visible with generous clean margins. Choose approved portrait/landscape orientation, never force the map to landscape. Edge-to-edge definition at native resolution, crisp fine contours only where present, restrained tonal separation, no props, no legend/title block/scale bar/border/brand overlay or text. Match the complete canonical crop and ensure detail survives at 300 px. This is the unique thumbnail source; do not generate a separate thumbnail map.

**Master:** 1:1 master, 3000 × 3000 px. **Proposed name:** `hero.webp`.

### Orthographic map-reading view — `top`

Use a true orthographic or telecentric north-up overhead render of the same approved slab and texture against #F7F7F2. Camera perpendicular to the surface; no keystone or perspective warp. Keep the entire source-approved physical extent and all edges in frame, with enough whitespace for a clean gallery crop; do not crop geographic features. Very soft twin diffuse lighting with minimal shadows so contacts and geological colors read faithfully. Color manage to approved source proof; no extra title, compass, legend, grid, boundary, or graphic. Where exact original labels are present within product trim, retain them from the source; never simulate typography. This is a product visualization, not an independent geological map for navigation or fieldwork.

**Master:** 1:1 master, 3000 × 3000 px. **Proposed name:** `top.webp`.

### Museum-grade macro detail — `detail`

Use the actual selected, human-verified source feature at the exact registered coordinates on the approved mesh. Frame a close-up of that geographic patch plus sufficient neighbouring texture for recognition, 100 mm macro-equivalent perspective at a low oblique angle from the side that best reveals existing relief. Controlled raking soft light, gentle fill, neutral white balance, full local focus with restrained natural depth of field outside the target patch. Show real relief microgeometry and authentic, approved surface finish only; avoid artificially enhanced contours, sharpened aliasing, speculative layers, striations, fabricated printing grain, fake ore texture or extreme blur. Cross-check the patch against the orthographic render at 100% before approval. If source resolution is inadequate, do not generate or invent detail; mark this view unavailable until a better source is cleared.

**Master:** 4:3 master, 3200 × 2400 px. **Proposed name:** `detail.webp`.

### Physical scale / build view — `scale`

Use the very same canonical model in a clean studio on #F7F7F2; select a shallow 12–18° elevation side-oblique viewpoint with an 85 mm lens so the actual base thickness, edge and relief profile are legible without artificially increasing height. Frame the full slab, with a neutral unbranded verified-size ruler or scale object alongside if its real dimensions and product dimensions are available; render them in the same plane, exact scale and matching perspective. Do not show numeric labels generated by AI. If dimensions or thickness are not confirmed, omit the ruler and use the existing labelled nominal A3 diagram separately; do not claim nominal A3 is measured product size. Keep material, geometry, physical edge and sidewall identical to hero; no display stand unless it is an approved included accessory.

**Master:** 4:3 master, 3200 × 2400 px. **Proposed name:** `scale.webp`.

### Warm executive office lifestyle — `lifestyle`

Architectural editorial photograph style in a sophisticated contemporary Zimbabwean executive/workspace setting: warm walnut desk or low display console, subtle textured neutral plaster, diffused natural side light, restrained brass or charcoal details in the background, tasteful minimal styling. Place the exact approved rasterized relief slab flat or on an independently approved support at its confirmed physical size; choose a camera view compatible with the canonical 3D model, 50–85 mm equivalent lens, realistic seamless perspective, ambient bounce, contact shadows and coherent daylight. Map remains the unmistakable principal subject: crisp source-derived texture, full recognisable silhouette and enough context to communicate a premium desk display. No fake client, person, logos, geologist endorsement, equipment or giant wall enlargement; props are contextual and not included. Use the user's Luxe Office or Warm Executive Office reference only for atmosphere if supplied, never for geographic surface, dimensions or materials. Keep accurate masked map pixels untouched; label publicly as a staged visualization unless it is a real photograph.

**Master:** 3:2 master, 3600 × 2400 px. **Proposed name:** `lifestyle.webp`.

### Product-specific social / Open Graph — `social`

Compose a wide editorial image from the approved map hero or approved new render of the identical mesh on #F7F7F2. The full product is placed on the left or center-left, with generous clean space on the right for post-production share text; ensure a safe crop for smaller link cards. Keep real map texture recognisable at 1200×630, subtle upper-left key and realistic soft contact shadow. Match the hero's physical color and scale; no new relief, no collage of different maps, no misleading exaggerated depth, no text generation, no marketing claims. If editorial typography is required, add the exact verified product title and bulletin using a deterministic layout tool after export, with accessible contrast; alternatively leave the image text-free. Produce the 1200×630 sRGB JPEG only after approving the master; create a separate vertical crop from a protected product layer if needed.

**Master:** 1.91:1 master, 2400 × 1260 px. **Proposed name:** `og.jpg`.


### Asset delivery and web integration (only after sign-off)

- Proposed per-map output folder: `public/products/renders/{slug}/`. Derive `thumb.webp` at 600×600 from the approved hero (centered protected crop, no independently imagined map); produce 1200 px and high-resolution 2400 px responsive hero versions, and 1600–2400 px gallery derivatives as needed. Use a restrained web-quality WebP encoder and visually verify geological details against the lossless master. Preserve sRGB and provide intrinsic width/height; do not strip required rights attribution from the production metadata record. Optimize the social image to 1200×630 JPEG. Suggested target sizes are starting points, not guaranteed limits; favor faithful cartography over aggressive compression.
- Each of the six primary image types and the thumbnail must refer only to its own slug and bulletin. Unique alt text describes the actual view and map edition, e.g. “Kwekwe Gold Belt Relief Map, Bulletin B20, source-derived oblique product render”. Detail alt text names a geological feature only when verified. Captions distinguish **source-derived 3D render**, **staged visualization**, **nominal format diagram**, or **actual product photograph**, as applicable. Do not keyword-stuff. Product page image, social metadata, image structured data and sitemap should point to verified public absolute URLs for that product, not SVG/fictional map imagery or unrelated editions. Keep existing fallback until that map's approved images exist. No fake stock claims, material claims, reviews or search-ranking promises.
- Do not replace catalogue assets merely because a prompt exists. Public integration, build, accessibility and SEO validation occur in a separate tested release after rights and evidence. No artwork or deploy is performed by this prompt library.

## Individual map briefs

Each entry specifies the source-candidate check and its distinct visual feature lock. To draft any shot manually, concatenate the product/title + its identity review and surface focus + the fidelity lock + the shot template. The CLI does this for each view and includes full candidate SHA-256 hashes. For any unresolved match, stop rather than substitute another edition.

### 1. Kwekwe Gold Belt Relief Map — B20

- **Slug:** `kwekwe-gold-belt` · **Status:** multi-candidate-review
- **Candidate inventory:** `B20.TIF` (GEOLOGICAL Maps, 7394×4892 px; SHA-256 309eaecb48fe…); `B20_kwekwe.tif` (other maps, 7394×4892 px; SHA-256 8e256c9e0b66…).
- **Identity review:** Resolve both B20 copies by checksum, title and approved crop; do not use B67 Kwekwe II.
- **Map-specific visual direction:** Choose an actual source-visible geological contact or legend-defined contrasting units, then locate the identical feature on the approved surface. Keep the Kwekwe B20 outline, exact color regions and registered topographic form.
- **Hero instruction:** Create the premium studio master for **Kwekwe Gold Belt Relief Map (B20)**, using only the locked, custodian-approved B20 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 2. Chegutu Relief Map — B44

- **Slug:** `chegutu-b44` · **Status:** multi-candidate-review
- **Candidate inventory:** `B44_CHEGUTU.tif` (GEOLOGICAL Maps, 4800×3672 px; SHA-256 faf2d0963f32…); `B44_CHEGUTU.tif` (other maps, 4800×3672 px; SHA-256 59997a7797ae…).
- **Identity review:** Compare the two B44 copies; verify cartographic content and use only the custodian-selected edition. Keep separate from B34 Umfuli west of Chegutu.
- **Map-specific visual direction:** Select a source-confirmed contact inside the Chegutu crop; preserve its true position and linework.
- **Hero instruction:** Create the premium studio master for **Chegutu Relief Map (B44)**, using only the locked, custodian-approved B44 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 3. Antelope Relief Map — B21

- **Slug:** `antelope` · **Status:** single-candidate-review
- **Candidate inventory:** `B21_antelope mine_south of Byo.tif` (GEOLOGICAL Maps, 3671×2977 px; SHA-256 92e95a2dc25a…).
- **Identity review:** Verify Antelope Mine south of Bulawayo is the intended B21 source and crop; no inference from the word Antelope.
- **Map-specific visual direction:** Choose a documented feature within the approved Antelope map, not a fabricated mine opening, road or landmark.
- **Hero instruction:** Create the premium studio master for **Antelope Relief Map (B21)**, using only the locked, custodian-approved B21 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 4. Battlefields Relief Map — B17

- **Slug:** `battlefields-b17` · **Status:** single-candidate-review
- **Candidate inventory:** `B17_Geol Map bwteen Battle fields & Kadoma.tif` (other maps, 6927×4569 px; SHA-256 78a3e4fbd005…).
- **Identity review:** Verify B17's Battlefields–Kadoma extent and title; retain this edition independently of B76.
- **Map-specific visual direction:** Find a visible boundary within the actual B17 sheet and reproduce it, excluding B76 features unless actually present on B17.
- **Hero instruction:** Create the premium studio master for **Battlefields Relief Map (B17)**, using only the locked, custodian-approved B17 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 5. Battlefields Relief Map — B76

- **Slug:** `battlefields-b76` · **Status:** multi-candidate-review
- **Candidate inventory:** `B76 - Copy - Copy.pdf` (other maps, dimensions not recorded; SHA-256 2e76a4e57223…); `B76map.TIF` (other maps, 4352×3456 px; SHA-256 c068c2779922…).
- **Identity review:** Compare the B76 PDF and TIFF, confirm exact map page and approved crop; never substitute B17.
- **Map-specific visual direction:** Use a B76-specific crop with verified linework and geologic colors that distinguish it from B17.
- **Hero instruction:** Create the premium studio master for **Battlefields Relief Map (B76)**, using only the locked, custodian-approved B76 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 6. Between Mberengwa and W Nicholson Relief Map — B43

- **Slug:** `between-mberengwa-and-w-nicholson` · **Status:** single-candidate-review
- **Candidate inventory:** `B43_MBERENGWA TO WEST NICHLSON.tif` (GEOLOGICAL Maps, 10544×9039 px; SHA-256 f45463ae02a3…).
- **Identity review:** Verify the west Nicholson spelling used by the historical sheet and the complete approved Mberengwa–West Nicholson extent.
- **Map-specific visual direction:** Choose an actual contact or structural trace within the corridor; never invent a continuous ridge between endpoints.
- **Hero instruction:** Create the premium studio master for **Between Mberengwa and W Nicholson Relief Map (B43)**, using only the locked, custodian-approved B43 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 7. Buchwa Relief Map — B53

- **Slug:** `buchwa` · **Status:** single-candidate-review
- **Candidate inventory:** `B53.TIF` (GEOLOGICAL Maps, 4816×4872 px; SHA-256 7f02040ddee4…).
- **Identity review:** Confirm B53's sheet title and Buchwa extent; near-square scan must not be stretched to A3.
- **Map-specific visual direction:** Use a registered source feature in the Buchwa region; depict only the relief present in the elevation data.
- **Hero instruction:** Create the premium studio master for **Buchwa Relief Map (B53)**, using only the locked, custodian-approved B53 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 8. Bulawayo Relief Map — B35

- **Slug:** `bulawayo` · **Status:** single-candidate-review
- **Candidate inventory:** `B35_BULAWAYO.tif` (GEOLOGICAL Maps, 10772×7450 px; SHA-256 5ffb7333ff29…).
- **Identity review:** Confirm B35 Bulawayo coverage; no generic city imagery, buildings or road networks.
- **Map-specific visual direction:** Select a documented contact in the actual geological sheet, with topography anchored to the DEM.
- **Hero instruction:** Create the premium studio master for **Bulawayo Relief Map (B35)**, using only the locked, custodian-approved B35 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 9. Concession-Msoneddi Relief Map — B41

- **Slug:** `concession-msoneddi` · **Status:** identity-hold
- **Candidate inventory:** `B41_CONCESSION MAZOWE.tif` (GEOLOGICAL Maps, 4432×3452 px; SHA-256 5f1c62de1070…).
- **Identity review:** B41 candidate filename names Concession Mazowe rather than Concession-Msoneddi; resolve catalogue/source identity before any render.
- **Map-specific visual direction:** After approval, choose a contact visible in the matched B41 crop; no speculative link to Mazowe.
- **Hero instruction:** Create the premium studio master for **Concession-Msoneddi Relief Map (B41)**, using only the locked, custodian-approved B41 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 10. Copper Queen Relief Map — B66

- **Slug:** `copper-queen` · **Status:** single-candidate-review
- **Candidate inventory:** `B66map.TIF` (other maps, 9024×7200 px; SHA-256 143b9b5503fd…).
- **Identity review:** Confirm that B66 sheet title and extent correspond to Copper Queen; no copper coloration, ore veins or mine equipment added because of the name.
- **Map-specific visual direction:** Use the exact B66 legend palette and a verified local contact, independent of assumed mineral composition.
- **Hero instruction:** Create the premium studio master for **Copper Queen Relief Map (B66)**, using only the locked, custodian-approved B66 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 11. Enterprise Relief Map — B7

- **Slug:** `enterprise` · **Status:** single-candidate-review
- **Candidate inventory:** `B07.TIF` (GEOLOGICAL Maps, 4062×2192 px; SHA-256 a5ebb92a6033…).
- **Identity review:** Verify B7 Enterprise map title and bounds; wide scan should not be distorted.
- **Map-specific visual direction:** Select one actual B7 mapped texture feature; do not insert an enterprise site or development.
- **Hero instruction:** Create the premium studio master for **Enterprise Relief Map (B7)**, using only the locked, custodian-approved B7 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 12. Filabusi Relief Map — B27

- **Slug:** `filabusi` · **Status:** single-candidate-review
- **Candidate inventory:** `B27_filabusi_gwanda_insiza.tif` (GEOLOGICAL Maps, 5685×4952 px; SHA-256 53883ef023a5…).
- **Identity review:** B27 filename includes Filabusi, Gwanda and Insiza; obtain the approved B27 extent instead of arbitrarily cropping one town.
- **Map-specific visual direction:** Show the same verified Filabusi-related contact in top, macro and oblique views; no cross-edition mixing with B24/B36.
- **Hero instruction:** Create the premium studio master for **Filabusi Relief Map (B27)**, using only the locked, custodian-approved B27 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 13. Fort Victoria Relief Map — B58

- **Slug:** `fort-victoria` · **Status:** multi-candidate-review
- **Candidate inventory:** `B58_1.TIF` (GEOLOGICAL Maps, 4528×3528 px; SHA-256 edbeba705043…); `B58_2.TIF` (GEOLOGICAL Maps, 6352×5440 px; SHA-256 858c9bcb8ce5…); `B58_3.TIF` (GEOLOGICAL Maps, 10192×8727 px; SHA-256 a49a53700cd5…).
- **Identity review:** Three B58 sheets require panel selection or an explicitly approved georeferenced mosaic. Confirm Fort Victoria title and catalogued boundaries.
- **Map-specific visual direction:** Choose a feature from the selected B58 panel or mosaic, not a fabricated continuation across seams.
- **Hero instruction:** Create the premium studio master for **Fort Victoria Relief Map (B58)**, using only the locked, custodian-approved B58 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 14. Ft Rixon Relief Map — B61

- **Slug:** `ft-rixon` · **Status:** multi-candidate-review
- **Candidate inventory:** `B61_1 map.TIF` (other maps, 4136×3956 px; SHA-256 a216ee8e87b9…); `B61_2 map.TIF` (other maps, 5888×3760 px; SHA-256 8cda4edcc13f…).
- **Identity review:** Confirm B61 panel 1 and panel 2 coverage; choose approved panel or registered mosaic.
- **Map-specific visual direction:** Select an actual feature from the approved Ft Rixon extent, retaining its panel registration.
- **Hero instruction:** Create the premium studio master for **Ft Rixon Relief Map (B61)**, using only the locked, custodian-approved B61 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 15. Gaika Goldfield Relief Map — B14

- **Slug:** `gaika-goldfield` · **Status:** single-candidate-review
- **Candidate inventory:** `B14.TIF` (GEOLOGICAL Maps, 4000×2785 px; SHA-256 1afb9d812081…).
- **Identity review:** Verify B14 Gaika Goldfield title, map limits and palette; do not add gold glitter or visible resource deposits.
- **Map-specific visual direction:** Select a real mapped unit boundary and fine detail within the registered B14 texture.
- **Hero instruction:** Create the premium studio master for **Gaika Goldfield Relief Map (B14)**, using only the locked, custodian-approved B14 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 16. Great Dyke Relief Map — B47

- **Slug:** `great-dyke` · **Status:** multi-candidate-review
- **Candidate inventory:** `B47_E.TIF` (GEOLOGICAL Maps, 2800×3972 px; SHA-256 576da96a4e23…); `B47_F.TIF` (GEOLOGICAL Maps, 2800×3680 px; SHA-256 35c92d56041e…); `B47_G.TIF` (GEOLOGICAL Maps, 2800×3680 px; SHA-256 77c8d6651ff0…); `B47_H.TIF` (GEOLOGICAL Maps, 2928×3684 px; SHA-256 1257eb913f5d…); `B47_I.TIF` (GEOLOGICAL Maps, 2928×3900 px; SHA-256 721906c1d9a4…); `B47_A_GREAT DYKE SNAKES HEAD.tif` (other maps, 3456×5476 px; SHA-256 75037556a2cb…); `B47_C_GREAT DYKE BWTEEN CHEGUTU AND HRE.tif` (other maps, 3752×4080 px; SHA-256 0908304d9d4f…); `B47_D.TIF` (other maps, 3752×4084 px; SHA-256 c208080e8495…).
- **Identity review:** Eight candidate B47 panels have different coverage; confirm the product's specific extent, whether single sheet or approved georeferenced mosaic; do not claim all Great Dyke panels are present.
- **Map-specific visual direction:** Select a verified B47 panel-specific structural/contact feature; do not extrapolate a continuous landform across unregistered gaps.
- **Hero instruction:** Create the premium studio master for **Great Dyke Relief Map (B47)**, using only the locked, custodian-approved B47 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 17. Gwanda Gold Belt Relief Map — B24

- **Slug:** `gwanda-gold-belt` · **Status:** single-candidate-review
- **Candidate inventory:** `B24_Lower Gwanda.tif` (GEOLOGICAL Maps, 5198×3533 px; SHA-256 aa453fda45b1…).
- **Identity review:** B24 candidate is titled Lower Gwanda in the filename; verify intended Gwanda Gold Belt edition and approved crop; separate B36.
- **Map-specific visual direction:** Select a documented B24 contact, preserving palette and geometry instead of copying B36.
- **Hero instruction:** Create the premium studio master for **Gwanda Gold Belt Relief Map (B24)**, using only the locked, custodian-approved B24 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 18. Gwanda Relief Map — B36

- **Slug:** `gwanda` · **Status:** single-candidate-review
- **Candidate inventory:** `B36_GWANDA.tif` (GEOLOGICAL Maps, 3656×5738 px; SHA-256 86754318445d…).
- **Identity review:** Confirm B36 Gwanda sheet and portrait scan bounds; preserve the approved product's actual orientation.
- **Map-specific visual direction:** Use a B36-specific geological feature; never reuse B24 Lower Gwanda surface geometry.
- **Hero instruction:** Create the premium studio master for **Gwanda Relief Map (B36)**, using only the locked, custodian-approved B36 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 19. Gweru Relief Map — B39

- **Slug:** `gweru` · **Status:** multi-candidate-review
- **Candidate inventory:** `B39_GWERU.tif` (GEOLOGICAL Maps, 6000×2768 px; SHA-256 287ede84a19c…); `B39map.TIF` (other maps, 6000×2768 px; SHA-256 de49d1d76249…).
- **Identity review:** Two B39 files share dimensions but have different checksums. Approve only the correct Gweru edition. Preserve the wide source footprint without stretching.
- **Map-specific visual direction:** Locate a verified B39 feature; do not import Gweru–Redcliff B86 or Lower Gweru B37 texture.
- **Hero instruction:** Create the premium studio master for **Gweru Relief Map (B39)**, using only the locked, custodian-approved B39 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 20. Gweru-Redcliff Relief Map — B86

- **Slug:** `gweru-redcliff` · **Status:** single-candidate-review
- **Candidate inventory:** `B86map.TIF` (other maps, 9810×7591 px; SHA-256 7102a71d885e…).
- **Identity review:** Confirm B86 Gweru–Redcliff coverage against the historical sheet; do not substitute B39 or B37.
- **Map-specific visual direction:** Select a source-confirmed feature within B86, retaining the exact surface model in every view.
- **Hero instruction:** Create the premium studio master for **Gweru-Redcliff Relief Map (B86)**, using only the locked, custodian-approved B86 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 21. Hunter’s Road Relief Map — B31

- **Slug:** `hunter-s-road` · **Status:** single-candidate-review
- **Candidate inventory:** `B31_hunters rd_gweru.tif` (GEOLOGICAL Maps, 9008×6000 px; SHA-256 c2cf606fe309…).
- **Identity review:** Confirm B31 Hunter's Road/Gweru extent; no invented road or building geometry.
- **Map-specific visual direction:** Use a source-confirmed boundary or line from the approved crop, not a proposed route.
- **Hero instruction:** Create the premium studio master for **Hunter’s Road Relief Map (B31)**, using only the locked, custodian-approved B31 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 22. Hwange Coalfields Relief Map — B48

- **Slug:** `hwange-coalfields` · **Status:** single-candidate-review
- **Candidate inventory:** `B48.TIF` (GEOLOGICAL Maps, 8864×4904 px; SHA-256 7bb470433b1e…).
- **Identity review:** Confirm B48 Hwange Coalfields sheet; distinguish it from B4 and B15 historical Wankie editions.
- **Map-specific visual direction:** Select a real mapped unit boundary; avoid invented black seams, pits, smoke or mines.
- **Hero instruction:** Create the premium studio master for **Hwange Coalfields Relief Map (B48)**, using only the locked, custodian-approved B48 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 23. Jumbo Mine Relief Map — B33

- **Slug:** `jumbo-mine` · **Status:** identity-hold
- **Candidate inventory:** `B33_mazowe mine & iron duke.tif` (GEOLOGICAL Maps, 7333×5463 px; SHA-256 244a091d5cbc…).
- **Identity review:** B33 filename refers to Mazowe Mine & Iron Duke, not Jumbo Mine. Treat as a source identity hold; obtain custodian confirmation or correct sheet.
- **Map-specific visual direction:** Only after identity is resolved, choose an actual B33 feature. Do not manufacture a Jumbo Mine landscape.
- **Hero instruction:** Create the premium studio master for **Jumbo Mine Relief Map (B33)**, using only the locked, custodian-approved B33 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 24. Kadoma Relief Map — B5

- **Slug:** `kadoma-b05` · **Status:** single-candidate-review
- **Candidate inventory:** `B05.TIF` (GEOLOGICAL Maps, 6304×3679 px; SHA-256 dd472656b936…).
- **Identity review:** Verify B5 sheet title and approved crop. Keep B5 Kadoma distinct from B64 and B17.
- **Map-specific visual direction:** Use a B5-specific source contact and exact elevation model, never a B64 texture.
- **Hero instruction:** Create the premium studio master for **Kadoma Relief Map (B5)**, using only the locked, custodian-approved B5 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 25. Kadoma Relief Map — B64

- **Slug:** `kadoma-b64` · **Status:** multi-candidate-review
- **Candidate inventory:** `B64.TIF` (other maps, 8720×7200 px; SHA-256 69f165921b58…); `B64.TIF` (other maps, 8720×7200 px; SHA-256 4b08427d1f6c…).
- **Identity review:** Two B64 entries share filename and dimensions but have different checksums; verify selected edition and keep B5 separate.
- **Map-specific visual direction:** Locate a real feature on the approved B64 sheet; demonstrate the distinct texture without inventing differences.
- **Hero instruction:** Create the premium studio master for **Kadoma Relief Map (B64)**, using only the locked, custodian-approved B64 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 26. Kamativi and Lubimbi Relief Map — B57

- **Slug:** `kamativi-and-lubimbi` · **Status:** single-candidate-review
- **Candidate inventory:** `B57.TIF` (GEOLOGICAL Maps, 7056×5704 px; SHA-256 2c375dcaf017…).
- **Identity review:** Confirm B57 Kamativi and Lubimbi map bounds and whether both locations are in the approved crop.
- **Map-specific visual direction:** Choose an actual feature within B57; no added mineral deposits, road connections or town icons.
- **Hero instruction:** Create the premium studio master for **Kamativi and Lubimbi Relief Map (B57)**, using only the locked, custodian-approved B57 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 27. Kwekwe II Relief Map — B67

- **Slug:** `kwekwe-ii` · **Status:** single-candidate-review
- **Candidate inventory:** `B67 map.TIF` (other maps, 8400×5408 px; SHA-256 8a41f848a2ef…).
- **Identity review:** Confirm B67 Kwekwe II is the intended sheet, not flagship B20.
- **Map-specific visual direction:** Use a B67-specific surface feature visible on the actual sheet; maintain its separate palette and geometry.
- **Hero instruction:** Create the premium studio master for **Kwekwe II Relief Map (B67)**, using only the locked, custodian-approved B67 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 28. Lonely Mine Relief Map — B11

- **Slug:** `lonely-mine` · **Status:** single-candidate-review
- **Candidate inventory:** `B11.TIF` (GEOLOGICAL Maps, 6897×4335 px; SHA-256 7eabacba4c4e…).
- **Identity review:** Confirm B11 Lonely Mine map identity and crop.
- **Map-specific visual direction:** Choose a real mapped boundary, not an isolated mine shaft, excavation or industrial structure.
- **Hero instruction:** Create the premium studio master for **Lonely Mine Relief Map (B11)**, using only the locked, custodian-approved B11 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 29. Lower Gweru Relief Map — B37

- **Slug:** `lower-gweru` · **Status:** single-candidate-review
- **Candidate inventory:** `B37_LOWER GWERU.tif` (GEOLOGICAL Maps, 10213×4027 px; SHA-256 8a3d29eab003…).
- **Identity review:** Confirm B37 Lower Gweru crop; scan is very wide, so preserve geographic scale and avoid A3 stretching. Keep B39 and B86 separate.
- **Map-specific visual direction:** Select a B37-specific contact away from trim edges; maintain aspect and position in top and macro views.
- **Hero instruction:** Create the premium studio master for **Lower Gweru Relief Map (B37)**, using only the locked, custodian-approved B37 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 30. Mafungabusi Relief Map — B81

- **Slug:** `mafungabusi` · **Status:** single-candidate-review
- **Candidate inventory:** `B81map.TIF` (other maps, 5256×4072 px; SHA-256 929884547cb6…).
- **Identity review:** Confirm B81 Mafungabusi title and source extent.
- **Map-specific visual direction:** Choose a verified B81 texture feature; do not add forest cover, trees or rough terrain based on place name.
- **Hero instruction:** Create the premium studio master for **Mafungabusi Relief Map (B81)**, using only the locked, custodian-approved B81 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 31. Magondi Relief Map — B65

- **Slug:** `magondi` · **Status:** single-candidate-review
- **Candidate inventory:** `B65 map.TIF` (GEOLOGICAL Maps, 8964×7344 px; SHA-256 36b120d7c5a0…).
- **Identity review:** Confirm B65 Magondi identity, map boundaries and approved crop.
- **Map-specific visual direction:** Select an actual mapped unit/structural contact; preserve original linework and source colors.
- **Hero instruction:** Create the premium studio master for **Magondi Relief Map (B65)**, using only the locked, custodian-approved B65 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 32. Makaha Relief Map — B28

- **Slug:** `makaha` · **Status:** single-candidate-review
- **Candidate inventory:** `B28_Makaha.tif` (GEOLOGICAL Maps, 6278×3933 px; SHA-256 5ccc172ee309…).
- **Identity review:** Confirm B28 Makaha source map boundaries.
- **Map-specific visual direction:** Select a visually identifiable B28 feature from the approved source; no inferred geology.
- **Hero instruction:** Create the premium studio master for **Makaha Relief Map (B28)**, using only the locked, custodian-approved B28 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 33. Melsetter and Chipinge Relief Map — B60

- **Slug:** `melsetter-and-chipinge` · **Status:** multi-candidate-review
- **Candidate inventory:** `B60_1 map.TIF` (other maps, 3768×6008 px; SHA-256 2027837b0814…); `B60_2 map.TIF` (other maps, 7536×11439 px; SHA-256 a0811b0d14df…).
- **Identity review:** Resolve B60 panels 1 and 2 and confirm Melsetter and Chipinge catalogue scope. Portrait sheets must not be forced to landscape.
- **Map-specific visual direction:** Use a feature from the approved panel or registered mosaic; no seam invention or guessed connection between places.
- **Hero instruction:** Create the premium studio master for **Melsetter and Chipinge Relief Map (B60)**, using only the locked, custodian-approved B60 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 34. Mhangura Relief Map — B46

- **Slug:** `mhangura` · **Status:** single-candidate-review
- **Candidate inventory:** `B46 Map.TIF` (GEOLOGICAL Maps, 6432×5199 px; SHA-256 b9da2c729246…).
- **Identity review:** Confirm B46 Mhangura title and product bounds.
- **Map-specific visual direction:** Use an actual B46 mapped unit/contact; avoid added copper colors or mining structures.
- **Hero instruction:** Create the premium studio master for **Mhangura Relief Map (B46)**, using only the locked, custodian-approved B46 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 35. Miami Mica Relief Map — B51

- **Slug:** `miami-mica` · **Status:** single-candidate-review
- **Candidate inventory:** `B51.TIF` (GEOLOGICAL Maps, 10656×8184 px; SHA-256 b35425660717…).
- **Identity review:** Confirm B51 Miami Mica title and bounds.
- **Map-specific visual direction:** Select a real B51 contact; no shiny mica flakes or crystal fantasy on the surface.
- **Hero instruction:** Create the premium studio master for **Miami Mica Relief Map (B51)**, using only the locked, custodian-approved B51 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 36. Middle Sabi Relief Map — B52

- **Slug:** `middle-sabi` · **Status:** multi-candidate-review
- **Candidate inventory:** `B52_N.TIF` (GEOLOGICAL Maps, 2608×4412 px; SHA-256 ec03fa568c5b…); `B52_S.TIF` (GEOLOGICAL Maps, 3760×4924 px; SHA-256 27f67f87edef…).
- **Identity review:** B52 north and south panels require explicit selection or registered mosaic; confirm exact Middle Sabi scope.
- **Map-specific visual direction:** Use the selected panel's actual feature, preserving north/south placement and avoiding fictional drainage.
- **Hero instruction:** Create the premium studio master for **Middle Sabi Relief Map (B52)**, using only the locked, custodian-approved B52 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 37. Mutare Relief Map — B32

- **Slug:** `mutare` · **Status:** single-candidate-review
- **Candidate inventory:** `B32_Mutare.tif` (GEOLOGICAL Maps, 7936×6425 px; SHA-256 3dd4ebf9e229…).
- **Identity review:** Confirm B32 Mutare map bounds and orientation; use only the DEM for terrain heights.
- **Map-specific visual direction:** Select a real source-registered feature; don't add skyline, mountains or valley shapes from generic regional assumptions.
- **Hero instruction:** Create the premium studio master for **Mutare Relief Map (B32)**, using only the locked, custodian-approved B32 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 38. Mvuma and Felixburgh Relief Map — B56

- **Slug:** `mvuma-and-felixburgh` · **Status:** single-candidate-review
- **Candidate inventory:** `B56.tif` (GEOLOGICAL Maps, 6109×3688 px; SHA-256 be235503ddb8…).
- **Identity review:** Confirm B56 Mvuma and Felixburgh title and approved coverage.
- **Map-specific visual direction:** Choose a documented B56 texture feature; don't invent a road joining the named localities.
- **Hero instruction:** Create the premium studio master for **Mvuma and Felixburgh Relief Map (B56)**, using only the locked, custodian-approved B56 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 39. Mwanesi Range Relief Map — B54

- **Slug:** `mwanesi-range` · **Status:** single-candidate-review
- **Candidate inventory:** `B54.TIF` (GEOLOGICAL Maps, 4208×4544 px; SHA-256 a36fc029158b…).
- **Identity review:** Confirm B54 Mwanesi Range map identity and portrait-oriented source bounds.
- **Map-specific visual direction:** Show actual DEM-defined relief at a source-registered contact; no mountain amplification by prompt.
- **Hero instruction:** Create the premium studio master for **Mwanesi Range Relief Map (B54)**, using only the locked, custodian-approved B54 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 40. Odzi Relief Map — B45

- **Slug:** `odzi` · **Status:** single-candidate-review
- **Candidate inventory:** `B45.TIF` (GEOLOGICAL Maps, 4592×3400 px; SHA-256 27b720accdc1…).
- **Identity review:** Confirm B45 Odzi identity and approved geographic crop.
- **Map-specific visual direction:** Use a B45-specific contact or verified linework; no added river unless present in the source.
- **Hero instruction:** Create the premium studio master for **Odzi Relief Map (B45)**, using only the locked, custodian-approved B45 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 41. Queens Mine Relief Map — B30

- **Slug:** `queens-mine` · **Status:** single-candidate-review
- **Candidate inventory:** `B30_queens_Mat North.tif` (GEOLOGICAL Maps, 9909×6043 px; SHA-256 b1c4cd300a5e…).
- **Identity review:** Verify B30 Queens Mine/Matabeleland North filename matches the intended sheet and coverage.
- **Map-specific visual direction:** Select an actual B30 contact; no imaginary mine tunnels or facilities.
- **Hero instruction:** Create the premium studio master for **Queens Mine Relief Map (B30)**, using only the locked, custodian-approved B30 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 42. Sabi Coalfield Relief Map — B40

- **Slug:** `sabi-coalfield` · **Status:** multi-candidate-review
- **Candidate inventory:** `B40_A_LOWER SABI COAL FIELDS.tif` (GEOLOGICAL Maps, 3528×5324 px; SHA-256 c3c3a1d0d617…); `B40_B_LOWER SABI COAL.tif` (GEOLOGICAL Maps, 3824×3300 px; SHA-256 88ecb9b56bf2…).
- **Identity review:** Confirm B40 lower Sabi A/B sheets are the intended Sabi Coalfield edition and which panel(s) to use. Keep B52 separate.
- **Map-specific visual direction:** Show a source-verified feature on the approved B40 panel; avoid invented coal layers or seam appearances.
- **Hero instruction:** Create the premium studio master for **Sabi Coalfield Relief Map (B40)**, using only the locked, custodian-approved B40 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 43. Shabani and Belingwe Schist Belt Relief Map — B83

- **Slug:** `shabani-and-belingwe-schist-belt` · **Status:** single-candidate-review
- **Candidate inventory:** `B83map.TIF` (other maps, 2184×1844 px; SHA-256 c7e83224c896…).
- **Identity review:** B83 source is only 2184×1844 in inventory; inspect whether it meets output detail requirements or seek better scan. Preserve historical title and crop.
- **Map-specific visual direction:** Select an actual feature at native usable resolution; no AI-upscaled invented symbols/lines. Omit macro if detail cannot be resolved.
- **Hero instruction:** Create the premium studio master for **Shabani and Belingwe Schist Belt Relief Map (B83)**, using only the locked, custodian-approved B83 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 44. Shamva and Mazowe Relief Map — B18

- **Slug:** `shamva-and-mazowe` · **Status:** single-candidate-review
- **Candidate inventory:** `B18_shamva.tif` (GEOLOGICAL Maps, 6833×4962 px; SHA-256 504848e9edaa…).
- **Identity review:** B18 filename mentions Shamva only; verify intended combined Shamva and Mazowe extent before rendering. Keep B78 separate.
- **Map-specific visual direction:** Select an actual B18 feature; no fabricated second region or B78 copy.
- **Hero instruction:** Create the premium studio master for **Shamva and Mazowe Relief Map (B18)**, using only the locked, custodian-approved B18 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 45. Shamva Relief Map — B78

- **Slug:** `shamva` · **Status:** single-candidate-review
- **Candidate inventory:** `B78 Map.TIF` (GEOLOGICAL Maps, 4352×3812 px; SHA-256 7d50bf5a2d37…).
- **Identity review:** Confirm B78 Shamva map title and bounds independent of B18.
- **Map-specific visual direction:** Use a B78-specific source-registered contact; never transfer the combined B18 texture.
- **Hero instruction:** Create the premium studio master for **Shamva Relief Map (B78)**, using only the locked, custodian-approved B78 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 46. Shurugwi Mineral Belt Relief Map — B3

- **Slug:** `shurugwi-mineral-belt` · **Status:** single-candidate-review
- **Candidate inventory:** `B03.TIF` (GEOLOGICAL Maps, 3340×4333 px; SHA-256 d686b49d3ad1…).
- **Identity review:** Verify B3 Shurugwi Mineral Belt historical sheet and approved portrait/landscape orientation; keep B59 independent.
- **Map-specific visual direction:** Select a documented B3 feature; no stylized mineral veins or B59 surface borrowing.
- **Hero instruction:** Create the premium studio master for **Shurugwi Mineral Belt Relief Map (B3)**, using only the locked, custodian-approved B3 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 47. Sinoia Banket Relief Map — B49

- **Slug:** `sinoia-banket` · **Status:** single-candidate-review
- **Candidate inventory:** `B49.TIF` (GEOLOGICAL Maps, 4432×4220 px; SHA-256 d87c22ca6191…).
- **Identity review:** Confirm B49 Sinoia Banket historical title and extent; keep B9 separate.
- **Map-specific visual direction:** Use a B49-specific contact or trace; avoid visual substitution from Sinoia Lomagundi.
- **Hero instruction:** Create the premium studio master for **Sinoia Banket Relief Map (B49)**, using only the locked, custodian-approved B49 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 48. Sinoia Lomagundi Relief Map — B9

- **Slug:** `sinoia-lomagundi` · **Status:** single-candidate-review
- **Candidate inventory:** `B9.tif` (GEOLOGICAL Maps, 7488×3985 px; SHA-256 195054c1ade2…).
- **Identity review:** Confirm B9 Sinoia Lomagundi map and wide scan crop; do not substitute B49.
- **Map-specific visual direction:** Show a B9-specific mapped feature, preserving true geometry and linework.
- **Hero instruction:** Create the premium studio master for **Sinoia Lomagundi Relief Map (B9)**, using only the locked, custodian-approved B9 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 49. South and West of Shurugwi Relief Map — B59

- **Slug:** `south-and-west-of-shurugwi` · **Status:** multi-candidate-review
- **Candidate inventory:** `B59_1.TIF` (GEOLOGICAL Maps, 4936×5248 px; SHA-256 9d90a8a8c7b8…); `B59_2.TIF` (GEOLOGICAL Maps, 2707×4329 px; SHA-256 95b98fbdf6e5…); `B59_3.TIF` (GEOLOGICAL Maps, 4888×3264 px; SHA-256 30c95654c430…); `B59_1 map.TIF` (other maps, 4936×5248 px; SHA-256 455d2a8a9ef4…); `B59_3 map.TIF` (other maps, 4888×3264 px; SHA-256 1a10cd84eb20…).
- **Identity review:** B59 sheets 1–3 plus alternate copies of 1 and 3 have different checksums; approve exact files/registered extent. Keep separate from B3.
- **Map-specific visual direction:** Use a documented feature from the chosen panel or mosaic; no invented seams or landscape continuation.
- **Hero instruction:** Create the premium studio master for **South and West of Shurugwi Relief Map (B59)**, using only the locked, custodian-approved B59 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 50. Southern Urungwe Relief Map — B55

- **Slug:** `southern-urungwe` · **Status:** single-candidate-review
- **Candidate inventory:** `B55.TIF` (GEOLOGICAL Maps, 6020×3312 px; SHA-256 42c446d35c34…).
- **Identity review:** Confirm B55 Southern Urungwe sheet title and wide source coverage.
- **Map-specific visual direction:** Use actual B55 contact placement and approved crop; preserve historical naming without invented modern labels.
- **Hero instruction:** Create the premium studio master for **Southern Urungwe Relief Map (B55)**, using only the locked, custodian-approved B55 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 51. Tengwe Relief Map — B75

- **Slug:** `tengwe` · **Status:** multi-candidate-review
- **Candidate inventory:** `B75map.TIF` (other maps, 4360×3600 px; SHA-256 7bdccaa9fbf9…); `B75map.TIF` (other maps, 4360×3600 px; SHA-256 2eb7fa53fd9d…).
- **Identity review:** Two B75 copies share filename and dimensions but checksums differ; approve one.
- **Map-specific visual direction:** Choose a B75-specific feature and preserve fine linework; do not randomly blend the copies.
- **Hero instruction:** Create the premium studio master for **Tengwe Relief Map (B75)**, using only the locked, custodian-approved B75 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 52. Umfuli Gold Belt Relief Map — B34

- **Slug:** `umfuli-gold-belt` · **Status:** single-candidate-review
- **Candidate inventory:** `B34_UMFULI_WEST OF CHEGUTU.tif` (GEOLOGICAL Maps, 4347×2846 px; SHA-256 eb638a50b739…).
- **Identity review:** Confirm B34 Umfuli west of Chegutu coverage, not B44 Chegutu.
- **Map-specific visual direction:** Show an actual B34 gold-belt contact or other documented unit boundary; no metallic gold rendering.
- **Hero instruction:** Create the premium studio master for **Umfuli Gold Belt Relief Map (B34)**, using only the locked, custodian-approved B34 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 53. Umvukwe Range Relief Map — B16

- **Slug:** `umvukwe-range` · **Status:** single-candidate-review
- **Candidate inventory:** `B16.TIF` (GEOLOGICAL Maps, 4175×5208 px; SHA-256 aae899c520e5…).
- **Identity review:** Confirm B16 Umvukwe Range sheet title and portrait scan orientation.
- **Map-specific visual direction:** Use the DEM-derived relief and a verified B16 contact; do not exaggerate peaks.
- **Hero instruction:** Create the premium studio master for **Umvukwe Range Relief Map (B16)**, using only the locked, custodian-approved B16 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 54. Wankie Coalfield 1 Relief Map — B4

- **Slug:** `wankie-coalfield-1` · **Status:** single-candidate-review
- **Candidate inventory:** `B04.TIF` (GEOLOGICAL Maps, 6768×2551 px; SHA-256 87212657eac7…).
- **Identity review:** Confirm B4 historical Wankie Coalfield 1 map; very wide 6768×2551 scan, use approved crop/blank margin rather than stretching.
- **Map-specific visual direction:** Show a B4-specific source feature; never reuse B15 central or B48 Hwange geometry. No invented coal seams.
- **Hero instruction:** Create the premium studio master for **Wankie Coalfield 1 Relief Map (B4)**, using only the locked, custodian-approved B4 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 55. Wankie Coalfield Central Part Relief Map — B15

- **Slug:** `wankie-coalfield-central-part` · **Status:** single-candidate-review
- **Candidate inventory:** `B15.TIF` (GEOLOGICAL Maps, 4075×4245 px; SHA-256 7d19e209da13…).
- **Identity review:** Confirm B15 historical Wankie Coalfield central-part sheet, near-square footprint; keep B4 and B48 separate.
- **Map-specific visual direction:** Choose a B15-specific central-part mapped feature, independent of the other Wankie/Hwange editions.
- **Hero instruction:** Create the premium studio master for **Wankie Coalfield Central Part Relief Map (B15)**, using only the locked, custodian-approved B15 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

### 56. West of Mt Darwin Relief Map — B10

- **Slug:** `west-of-mt-darwin` · **Status:** single-candidate-review
- **Candidate inventory:** `B10.TIF` (GEOLOGICAL Maps, 6882×4595 px; SHA-256 14a902cc2fde…).
- **Identity review:** Confirm B10 West of Mt Darwin map and approved westward extent.
- **Map-specific visual direction:** Select a documented B10 feature; no generic Mount Darwin peak or assumed landmark.
- **Hero instruction:** Create the premium studio master for **West of Mt Darwin Relief Map (B10)**, using only the locked, custodian-approved B10 model and mapped texture; follow the hero template and retain this specific surface feature at its verified location. Then render the top, macro, scale, lifestyle and social views from that same approved model. Keep the original orientation and physical aspect; never substitute a geographically similar product.

