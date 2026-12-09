const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

require('@babel/register')({ presets: ['next/babel'], extensions: ['.js', '.jsx'] });

const { getCatalogueProducts, searchCatalogue } = require('../src/data/catalog/catalogue-adapter');
const { productSchema } = require('../src/data/catalog/seo-content');

const products = getCatalogueProducts();
assert.equal(products.length, 56, 'all public products are checked');
assert.ok(new Set(products.map((product) => product.copy.angle)).size >= 4, 'uses at least four copy angles');

for (const product of products) {
  const copy = product.copy;
  assert.ok(copy.heroHeadline.includes(copy.sourceSubject), `${product.slug}: headline names the source subject`);
  assert.ok(copy.heroLede.includes(product.bulletinId), `${product.slug}: lede names the bulletin`);
  assert.ok(copy.whatItShows.includes(copy.sourceSubject), `${product.slug}: detail names the source subject`);
  assert.ok(copy.metaTitle.includes(product.bulletinId), `${product.slug}: SEO title names the bulletin`);
  assert.ok(copy.metaDescription.includes('raised printed geological map'), `${product.slug}: plain product description`);
  assert.ok(copy.metaDescription.length <= 190, `${product.slug}: concise meta description`);
  assert.ok(copy.faqs.length >= 5, `${product.slug}: useful FAQ set`);
  assert.ok(copy.faqs[0].question.includes(product.bulletinId), `${product.slug}: source-specific AEO question`);
  if (!Number.isFinite(product.priceUsd)) {
    assert.ok(!copy.metaTitle.includes('US$'), `${product.slug}: no false price in SEO title`);
  }
  const schema = productSchema(product);
  assert.equal(schema.description, copy.metaDescription, `${product.slug}: schema and visible metadata agree`);
  assert.ok(schema.additionalProperty.some((item) => item.name === 'Source bulletin' && item.value === product.bulletinId));
}

assert.ok(searchCatalogue('B20').some((product) => product.slug === 'kwekwe-gold-belt'), 'bulletin search works');

const root = path.join(__dirname, '..');
const details = fs.readFileSync(path.join(root, 'src/pages/product-details/[id].jsx'), 'utf8');
assert.ok(details.includes('copy.metaTitle'), 'product page uses generated SEO title');
assert.ok(!details.includes('A3 From US$400.95'), 'product page does not hardcode a universal price');
assert.ok(details.includes('copy.faqs'), 'visible FAQs match generated product FAQs');

const hero = fs.readFileSync(path.join(root, 'src/components/relief/ReliefHero.jsx'), 'utf8');
assert.ok(hero.includes('Raised printed geological maps'), 'homepage plainly says what is sold');
assert.ok(hero.includes('detail you can see and feel'), 'homepage explains tactile source detail');

console.log(`PASS: ${products.length} products have varied, source-specific copy, SEO, AEO and schema.`);
