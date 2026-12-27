import Product from '../models/productModel.js';
import Counter from '../models/counterModel.js';
import sampleProducts from './sampleProducts.js';

const addSampleProducts = async () => {
  // Saved one by one so that "newest first" keeps a fixed order.
  for (const [index, product] of sampleProducts.entries()) {
    await Product.create({ id: index + 1, ...product });
  }

  // The next product added in the shop continues from here.
  await Counter.updateOne(
    { name: 'product' },
    { seq: sampleProducts.length },
    { upsert: true }
  );
};

// Fills a brand-new database. The counter exists as soon as any product has been
// added, so a shop whose products were all deleted on purpose stays empty.
export const fillEmptyShop = async () => {
  const [hasProducts, hasCounter] = await Promise.all([
    Product.exists({}),
    Counter.exists({ name: 'product' }),
  ]);
  if (hasProducts || hasCounter) return;

  await addSampleProducts();
  console.log(`Empty shop: added ${sampleProducts.length} sample products`);
};

export default addSampleProducts;
