-- Seed SQL Script for Supabase
-- Run this in the SQL Editor of your Supabase project (https://supabase.com/dashboard/project/kxlhqblvnmyoswlwhkca)

-- 1. DROP TABLES IF THEY EXIST
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;

-- 2. CREATE CATEGORIES TABLE
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image TEXT
);

-- 3. CREATE PRODUCTS TABLE
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  price NUMERIC NOT NULL DEFAULT 0,
  discount_percentage NUMERIC DEFAULT 0,
  description TEXT,
  brand TEXT,
  sku TEXT,
  stock INTEGER DEFAULT 0,
  rating NUMERIC DEFAULT 0,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  images JSONB DEFAULT '[]'::jsonb,
  thumbnail TEXT,
  warranty_information TEXT,
  shipping_information TEXT,
  availability_status TEXT,
  return_policy TEXT,
  specifications JSONB DEFAULT '{}'::jsonb,
  reviews JSONB DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'active'
);

-- Enable Row Level Security (RLS) and set public select permissions
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-only access for categories" 
ON categories FOR SELECT USING (true);

CREATE POLICY "Allow public read-only access for products" 
ON products FOR SELECT USING (true);

-- 4. INSERT CATEGORIES
INSERT INTO categories (id, name, slug, description, image) VALUES (
  'cat-1',
  'Watches & Sunglasses',
  'watches-sunglasses',
  'Designer watches and luxury sunglasses for men and women.',
  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=500&q=60'
);
INSERT INTO categories (id, name, slug, description, image) VALUES (
  'cat-2',
  'Men''s Fashion',
  'mens-fashion',
  'Apparel, shirts, jackets and footwear for men.',
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=500&q=60'
);
INSERT INTO categories (id, name, slug, description, image) VALUES (
  'cat-3',
  'Women''s Fashion',
  'womens-fashion',
  'Trendy dresses, gowns, shoes, and jewelry for women.',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=500&q=60'
);
INSERT INTO categories (id, name, slug, description, image) VALUES (
  'cat-4',
  'Bags & Wallets',
  'bags-wallets',
  'Premium leather bags, handbags, and gents wallets.',
  'https://images.unsplash.com/photo-1627124703853-3a6a394c8b9d?auto=format&fit=crop&w=500&q=60'
);
INSERT INTO categories (id, name, slug, description, image) VALUES (
  'cat-5',
  'Beauty & Personal Care',
  'beauty-personal-care',
  'Skincare, fragrances, and beauty cosmetics.',
  'https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=60'
);

-- 5. INSERT PRODUCTS
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-1',
  'Essence Mascara Lash Princess',
  'essence-mascara-lash-princess',
  9.99,
  10.48,
  'The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.',
  'Essence',
  'BEA-ESS-ESS-001',
  99,
  2.56,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"]',
  'https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp',
  '1 week warranty',
  'Ships in 3-5 business days',
  'In Stock',
  'No return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"15.14 x 13.08 x 22.99 cm","Tags":"beauty, mascara"}',
  '[{"rating":3,"comment":"Would not recommend!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Eleanor Collins","reviewerEmail":"eleanor.collins@x.dummyjson.com"},{"rating":4,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Lucas Gordon","reviewerEmail":"lucas.gordon@x.dummyjson.com"},{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Eleanor Collins","reviewerEmail":"eleanor.collins@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-2',
  'Eyeshadow Palette with Mirror',
  'eyeshadow-palette-with-mirror',
  19.99,
  18.19,
  'The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it''s convenient for on-the-go makeup application.',
  'Glamour Beauty',
  'BEA-GLA-EYE-002',
  34,
  2.86,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp"]',
  'https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp',
  '1 year warranty',
  'Ships in 2 weeks',
  'In Stock',
  '7 days return policy',
  '{"Weight":"9 kg","Dimensions (W x H x D)":"9.26 x 22.47 x 27.67 cm","Tags":"beauty, eyeshadow"}',
  '[{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Savannah Gomez","reviewerEmail":"savannah.gomez@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Christian Perez","reviewerEmail":"christian.perez@x.dummyjson.com"},{"rating":1,"comment":"Poor quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Nicholas Bailey","reviewerEmail":"nicholas.bailey@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-3',
  'Powder Canister',
  'powder-canister',
  14.99,
  9.84,
  'The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.',
  'Velvet Touch',
  'BEA-VEL-POW-003',
  89,
  4.64,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp"]',
  'https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp',
  '3 months warranty',
  'Ships in 1-2 business days',
  'In Stock',
  'No return policy',
  '{"Weight":"8 kg","Dimensions (W x H x D)":"29.27 x 27.93 x 20.59 cm","Tags":"beauty, face powder"}',
  '[{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Alexander Jones","reviewerEmail":"alexander.jones@x.dummyjson.com"},{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Elijah Cruz","reviewerEmail":"elijah.cruz@x.dummyjson.com"},{"rating":1,"comment":"Very dissatisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Avery Perez","reviewerEmail":"avery.perez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-4',
  'Red Lipstick',
  'red-lipstick',
  12.99,
  12.16,
  'The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.',
  'Chic Cosmetics',
  'BEA-CHI-LIP-004',
  91,
  4.36,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp"]',
  'https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp',
  '3 year warranty',
  'Ships in 1 week',
  'In Stock',
  '7 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"18.11 x 28.38 x 22.17 cm","Tags":"beauty, lipstick"}',
  '[{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Liam Garcia","reviewerEmail":"liam.garcia@x.dummyjson.com"},{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Ruby Andrews","reviewerEmail":"ruby.andrews@x.dummyjson.com"},{"rating":5,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Clara Berry","reviewerEmail":"clara.berry@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-5',
  'Red Nail Polish',
  'red-nail-polish',
  8.99,
  11.44,
  'The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.',
  'Nail Couture',
  'BEA-NAI-NAI-005',
  79,
  4.32,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp"]',
  'https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp',
  '1 month warranty',
  'Ships overnight',
  'In Stock',
  'No return policy',
  '{"Weight":"8 kg","Dimensions (W x H x D)":"21.63 x 16.48 x 29.84 cm","Tags":"beauty, nail polish"}',
  '[{"rating":2,"comment":"Poor quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Benjamin Wilson","reviewerEmail":"benjamin.wilson@x.dummyjson.com"},{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Liam Smith","reviewerEmail":"liam.smith@x.dummyjson.com"},{"rating":1,"comment":"Very unhappy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Clara Berry","reviewerEmail":"clara.berry@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-6',
  'Calvin Klein CK One',
  'calvin-klein-ck-one',
  49.99,
  1.89,
  'CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It''s a versatile fragrance suitable for everyday wear.',
  'Calvin Klein',
  'FRA-CAL-CAL-006',
  29,
  4.37,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp","https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp","https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp"]',
  'https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp',
  '1 week warranty',
  'Ships overnight',
  'In Stock',
  '90 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"29.36 x 27.76 x 20.72 cm","Tags":"fragrances, perfumes"}',
  '[{"rating":2,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Layla Young","reviewerEmail":"layla.young@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Daniel Cook","reviewerEmail":"daniel.cook@x.dummyjson.com"},{"rating":3,"comment":"Not as described!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Jacob Cooper","reviewerEmail":"jacob.cooper@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-7',
  'Chanel Coco Noir Eau De',
  'chanel-coco-noir-eau-de',
  129.99,
  16.51,
  'Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.',
  'Chanel',
  'FRA-CHA-CHA-007',
  58,
  4.26,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp","https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp","https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp"]',
  'https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp',
  '3 year warranty',
  'Ships overnight',
  'In Stock',
  'No return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"24.5 x 25.7 x 25.98 cm","Tags":"fragrances, perfumes"}',
  '[{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Ruby Andrews","reviewerEmail":"ruby.andrews@x.dummyjson.com"},{"rating":5,"comment":"Awesome product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Leah Henderson","reviewerEmail":"leah.henderson@x.dummyjson.com"},{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Xavier Wright","reviewerEmail":"xavier.wright@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-8',
  'Dior J''adore',
  'dior-jadore',
  89.99,
  14.72,
  'J''adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.',
  'Dior',
  'FRA-DIO-DIO-008',
  98,
  3.8,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/fragrances/dior-j''adore/1.webp","https://cdn.dummyjson.com/product-images/fragrances/dior-j''adore/2.webp","https://cdn.dummyjson.com/product-images/fragrances/dior-j''adore/3.webp"]',
  'https://cdn.dummyjson.com/product-images/fragrances/dior-j''adore/thumbnail.webp',
  '1 week warranty',
  'Ships in 2 weeks',
  'In Stock',
  '7 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"27.67 x 28.28 x 11.83 cm","Tags":"fragrances, perfumes"}',
  '[{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Nicholas Bailey","reviewerEmail":"nicholas.bailey@x.dummyjson.com"},{"rating":4,"comment":"Great value for money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Penelope Harper","reviewerEmail":"penelope.harper@x.dummyjson.com"},{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Emma Miller","reviewerEmail":"emma.miller@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-9',
  'Dolce Shine Eau de',
  'dolce-shine-eau-de',
  69.99,
  0.62,
  'Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It''s a joyful and youthful scent.',
  'Dolce & Gabbana',
  'FRA-DOL-DOL-009',
  4,
  3.96,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp","https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/2.webp","https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/3.webp"]',
  'https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp',
  '3 year warranty',
  'Ships in 1 month',
  'Low Stock',
  '7 days return policy',
  '{"Weight":"6 kg","Dimensions (W x H x D)":"27.28 x 29.88 x 18.3 cm","Tags":"fragrances, perfumes"}',
  '[{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Mateo Bennett","reviewerEmail":"mateo.bennett@x.dummyjson.com"},{"rating":4,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Nolan Gonzalez","reviewerEmail":"nolan.gonzalez@x.dummyjson.com"},{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aurora Lawson","reviewerEmail":"aurora.lawson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-10',
  'Gucci Bloom Eau de',
  'gucci-bloom-eau-de',
  79.99,
  14.39,
  'Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It''s a modern and romantic scent.',
  'Gucci',
  'FRA-GUC-GUC-010',
  91,
  2.74,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp","https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/2.webp","https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/3.webp"]',
  'https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp',
  '6 months warranty',
  'Ships overnight',
  'In Stock',
  'No return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"20.92 x 21.68 x 11.2 cm","Tags":"fragrances, perfumes"}',
  '[{"rating":1,"comment":"Very dissatisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Cameron Perez","reviewerEmail":"cameron.perez@x.dummyjson.com"},{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Daniel Cook","reviewerEmail":"daniel.cook@x.dummyjson.com"},{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Addison Wright","reviewerEmail":"addison.wright@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-83',
  'Blue & Black Check Shirt',
  'blue-&-black-check-shirt',
  29.99,
  15.35,
  'The Blue & Black Check Shirt is a stylish and comfortable men''s shirt featuring a classic check pattern. Made from high-quality fabric, it''s suitable for both casual and semi-formal occasions.',
  'Fashion Trends',
  'MEN-FAS-BLU-083',
  38,
  3.64,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp","https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/2.webp","https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/3.webp","https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/thumbnail.webp',
  '3 year warranty',
  'Ships in 3-5 business days',
  'In Stock',
  '30 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"27.49 x 23.73 x 28.61 cm","Tags":"clothing, men''s shirts"}',
  '[{"rating":1,"comment":"Waste of money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Logan Lee","reviewerEmail":"logan.lee@x.dummyjson.com"},{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Zachary Lee","reviewerEmail":"zachary.lee@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aurora Rodriguez","reviewerEmail":"aurora.rodriguez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-84',
  'Gigabyte Aorus Men Tshirt',
  'gigabyte-aorus-men-tshirt',
  24.99,
  0.94,
  'The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it''s perfect for expressing your gaming style.',
  'Gigabyte',
  'MEN-GIG-GIG-084',
  90,
  3.18,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp","https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/2.webp","https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/3.webp","https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp',
  '3 year warranty',
  'Ships overnight',
  'In Stock',
  '30 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"22.31 x 26.47 x 13.27 cm","Tags":"clothing, men''s t-shirts"}',
  '[{"rating":5,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Amelia Perez","reviewerEmail":"amelia.perez@x.dummyjson.com"},{"rating":5,"comment":"Awesome product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Tyler Davis","reviewerEmail":"tyler.davis@x.dummyjson.com"},{"rating":1,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Harper King","reviewerEmail":"harper.king@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-85',
  'Man Plaid Shirt',
  'man-plaid-shirt',
  34.99,
  19.5,
  'The Man Plaid Shirt is a timeless and versatile men''s shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.',
  'Classic Wear',
  'MEN-CLA-PLA-085',
  82,
  3.46,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/2.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/3.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/thumbnail.webp',
  '1 week warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '7 days return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"9.34 x 5.97 x 10.85 cm","Tags":"clothing, men''s shirts"}',
  '[{"rating":3,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aubrey Wagner","reviewerEmail":"aubrey.wagner@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Evan Reed","reviewerEmail":"evan.reed@x.dummyjson.com"},{"rating":2,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Evelyn Gonzalez","reviewerEmail":"evelyn.gonzalez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-86',
  'Man Short Sleeve Shirt',
  'man-short-sleeve-shirt',
  19.99,
  6.83,
  'The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it''s perfect for a laid-back yet polished look.',
  'Casual Comfort',
  'MEN-CAS-SHO-086',
  2,
  2.9,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/1.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/2.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/3.webp","https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/thumbnail.webp',
  '3 year warranty',
  'Ships in 2 weeks',
  'Low Stock',
  '30 days return policy',
  '{"Weight":"2 kg","Dimensions (W x H x D)":"5.02 x 16.57 x 9.6 cm","Tags":"clothing, men''s shirts"}',
  '[{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Charlotte Lopez","reviewerEmail":"charlotte.lopez@x.dummyjson.com"},{"rating":2,"comment":"Poor quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Ellie Stewart","reviewerEmail":"ellie.stewart@x.dummyjson.com"},{"rating":1,"comment":"Would not recommend!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Sadie Morales","reviewerEmail":"sadie.morales@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-87',
  'Men Check Shirt',
  'men-check-shirt',
  27.99,
  11.38,
  'The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.',
  'Urban Chic',
  'MEN-URB-CHE-087',
  95,
  2.72,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/1.webp","https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/2.webp","https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/3.webp","https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shirts/men-check-shirt/thumbnail.webp',
  'No warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '30 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"23.48 x 7.03 x 27.33 cm","Tags":"clothing, men''s shirts"}',
  '[{"rating":3,"comment":"Would not recommend!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Mateo Nguyen","reviewerEmail":"mateo.nguyen@x.dummyjson.com"},{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Lucas Allen","reviewerEmail":"lucas.allen@x.dummyjson.com"},{"rating":2,"comment":"Very unhappy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Henry Adams","reviewerEmail":"henry.adams@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-88',
  'Nike Air Jordan 1 Red And Black',
  'nike-air-jordan-1-red-and-black',
  149.99,
  4.12,
  'The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.',
  'Nike',
  'MEN-NIK-NIK-088',
  7,
  4.77,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/2.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/3.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/thumbnail.webp',
  '1 year warranty',
  'Ships in 1 week',
  'In Stock',
  'No return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"17.44 x 9.52 x 27 cm","Tags":"footwear, athletic shoes"}',
  '[{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Elena Long","reviewerEmail":"elena.long@x.dummyjson.com"},{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Addison Wright","reviewerEmail":"addison.wright@x.dummyjson.com"},{"rating":1,"comment":"Waste of money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Mason Wright","reviewerEmail":"mason.wright@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-89',
  'Nike Baseball Cleats',
  'nike-baseball-cleats',
  79.99,
  18.04,
  'Nike Baseball Cleats are designed for maximum traction and performance on the baseball field. They provide stability and support for players during games and practices.',
  'Nike',
  'MEN-NIK-NIK-089',
  12,
  3.88,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/1.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/2.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/3.webp","https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shoes/nike-baseball-cleats/thumbnail.webp',
  '6 months warranty',
  'Ships in 2 weeks',
  'In Stock',
  'No return policy',
  '{"Weight":"9 kg","Dimensions (W x H x D)":"11.75 x 26.65 x 19.6 cm","Tags":"footwear, sports cleats"}',
  '[{"rating":5,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aaron Cook","reviewerEmail":"aaron.cook@x.dummyjson.com"},{"rating":2,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Noah Lewis","reviewerEmail":"noah.lewis@x.dummyjson.com"},{"rating":3,"comment":"Would not recommend!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Michael Johnson","reviewerEmail":"michael.johnson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-90',
  'Puma Future Rider Trainers',
  'puma-future-rider-trainers',
  89.99,
  4.2,
  'The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.',
  'Puma',
  'MEN-PUM-PUM-090',
  90,
  4.9,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp","https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/2.webp","https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/3.webp","https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/thumbnail.webp',
  '5 year warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '90 days return policy',
  '{"Weight":"6 kg","Dimensions (W x H x D)":"17.45 x 15.58 x 23.13 cm","Tags":"footwear, casual shoes"}',
  '[{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Jackson Morales","reviewerEmail":"jackson.morales@x.dummyjson.com"},{"rating":1,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Sophia Jones","reviewerEmail":"sophia.jones@x.dummyjson.com"},{"rating":5,"comment":"Very pleased!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Logan Torres","reviewerEmail":"logan.torres@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-91',
  'Sports Sneakers Off White & Red',
  'sports-sneakers-off-white-&-red',
  119.99,
  4.97,
  'The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.',
  'Off White',
  'MEN-OFF-SPO-091',
  17,
  4.77,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/2.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/3.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/thumbnail.webp',
  '1 week warranty',
  'Ships in 3-5 business days',
  'In Stock',
  '30 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"14.37 x 23.44 x 12.84 cm","Tags":"footwear, athletic shoes"}',
  '[{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Sadie Morales","reviewerEmail":"sadie.morales@x.dummyjson.com"},{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Julian Newton","reviewerEmail":"julian.newton@x.dummyjson.com"},{"rating":5,"comment":"Awesome product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Logan Lee","reviewerEmail":"logan.lee@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-92',
  'Sports Sneakers Off White Red',
  'sports-sneakers-off-white-red',
  109.99,
  0.04,
  'Another variant of the Sports Sneakers in Off White Red, featuring a unique design. These sneakers offer style and comfort for casual occasions.',
  'Off White',
  'MEN-OFF-SPO-092',
  62,
  4.69,
  'cat-2',
  '["https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/1.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/2.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/3.webp","https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/4.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-red/thumbnail.webp',
  '3 months warranty',
  'Ships overnight',
  'In Stock',
  '60 days return policy',
  '{"Weight":"9 kg","Dimensions (W x H x D)":"21.43 x 9.86 x 28.5 cm","Tags":"footwear, casual shoes"}',
  '[{"rating":4,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aurora Lawson","reviewerEmail":"aurora.lawson@x.dummyjson.com"},{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Gabriel Mitchell","reviewerEmail":"gabriel.mitchell@x.dummyjson.com"},{"rating":1,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Eli Bennett","reviewerEmail":"eli.bennett@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-93',
  'Brown Leather Belt Watch',
  'brown-leather-belt-watch',
  89.99,
  5.99,
  'The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look.',
  'Fashion Timepieces',
  'MEN-FAS-BRO-093',
  32,
  4.19,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/brown-leather-belt-watch/thumbnail.webp',
  '1 year warranty',
  'Ships in 1 month',
  'In Stock',
  '30 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"16.65 x 6.15 x 20.18 cm","Tags":"watches, leather watches"}',
  '[{"rating":1,"comment":"Very unhappy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"James Garcia","reviewerEmail":"james.garcia@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Avery Barnes","reviewerEmail":"avery.barnes@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"David Martinez","reviewerEmail":"david.martinez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-94',
  'Longines Master Collection',
  'longines-master-collection',
  1499.99,
  17.24,
  'The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it''s a symbol of luxury and sophistication.',
  'Longines',
  'MEN-LON-LON-094',
  100,
  3.87,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/longines-master-collection/thumbnail.webp',
  '1 week warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '7 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"15.39 x 10.06 x 20.32 cm","Tags":"watches, luxury watches"}',
  '[{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Eli Ward","reviewerEmail":"eli.ward@x.dummyjson.com"},{"rating":3,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Owen Fisher","reviewerEmail":"owen.fisher@x.dummyjson.com"},{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Nathan Reed","reviewerEmail":"nathan.reed@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-95',
  'Rolex Cellini Date Black Dial',
  'rolex-cellini-date-black-dial',
  8999.99,
  8.88,
  'The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex''s heritage.',
  'Rolex',
  'MEN-ROL-ROL-095',
  40,
  4.97,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-date-black-dial/thumbnail.webp',
  '3 months warranty',
  'Ships in 1 week',
  'In Stock',
  '90 days return policy',
  '{"Weight":"2 kg","Dimensions (W x H x D)":"13.46 x 26.1 x 17.9 cm","Tags":"watches, luxury watches"}',
  '[{"rating":3,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Owen Sullivan","reviewerEmail":"owen.sullivan@x.dummyjson.com"},{"rating":4,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Jonathan Pierce","reviewerEmail":"jonathan.pierce@x.dummyjson.com"},{"rating":1,"comment":"Would not buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Adrian Flores","reviewerEmail":"adrian.flores@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-96',
  'Rolex Cellini Moonphase',
  'rolex-cellini-moonphase',
  12999.99,
  17.52,
  'The Rolex Cellini Moonphase is a masterpiece of horology, featuring a moon phase complication and exquisite design. It reflects Rolex''s commitment to precision and elegance.',
  'Rolex',
  'MEN-ROL-ROL-096',
  36,
  2.58,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/rolex-cellini-moonphase/thumbnail.webp',
  '6 months warranty',
  'Ships overnight',
  'In Stock',
  '7 days return policy',
  '{"Weight":"2 kg","Dimensions (W x H x D)":"26.06 x 25.19 x 13.17 cm","Tags":"watches, luxury watches"}',
  '[{"rating":3,"comment":"Poor quality!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Ella Adams","reviewerEmail":"ella.adams@x.dummyjson.com"},{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Leo Rivera","reviewerEmail":"leo.rivera@x.dummyjson.com"},{"rating":4,"comment":"Very pleased!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Emma Miller","reviewerEmail":"emma.miller@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-97',
  'Rolex Datejust',
  'rolex-datejust',
  10999.99,
  3.73,
  'The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it''s a symbol of Rolex''s watchmaking excellence.',
  'Rolex',
  'MEN-ROL-ROL-097',
  86,
  3.66,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/thumbnail.webp',
  '2 year warranty',
  'Ships in 1 month',
  'In Stock',
  '7 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"23.11 x 19.97 x 27.04 cm","Tags":"watches, luxury watches"}',
  '[{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Alice Smith","reviewerEmail":"alice.smith@x.dummyjson.com"},{"rating":4,"comment":"Very pleased!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Abigail Rivera","reviewerEmail":"abigail.rivera@x.dummyjson.com"},{"rating":3,"comment":"Waste of money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Daniel Cook","reviewerEmail":"daniel.cook@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-98',
  'Rolex Submariner Watch',
  'rolex-submariner-watch',
  13999.99,
  5.05,
  'The Rolex Submariner is a legendary dive watch with a rich history. Known for its durability and water resistance, it''s a symbol of adventure and exploration.',
  'Rolex',
  'MEN-ROL-ROL-098',
  55,
  2.69,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/1.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/2.webp","https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mens-watches/rolex-submariner-watch/thumbnail.webp',
  '5 year warranty',
  'Ships in 1 month',
  'In Stock',
  '90 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"17.69 x 12.48 x 8.75 cm","Tags":"watches, luxury watches"}',
  '[{"rating":4,"comment":"Great value for money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Luna Perez","reviewerEmail":"luna.perez@x.dummyjson.com"},{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Hannah Robinson","reviewerEmail":"hannah.robinson@x.dummyjson.com"},{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Aaliyah Hanson","reviewerEmail":"aaliyah.hanson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-106',
  'Apple Watch Series 4 Gold',
  'apple-watch-series-4-gold',
  349.99,
  12.02,
  'The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display.',
  'Apple',
  'MOB-APP-APP-106',
  33,
  2.74,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp","https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/2.webp","https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/3.webp"]',
  'https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp',
  '6 months warranty',
  'Ships in 1 month',
  'In Stock',
  'No return policy',
  '{"Weight":"6 kg","Dimensions (W x H x D)":"27.69 x 28.03 x 7.11 cm","Tags":"electronics, smartwatches"}',
  '[{"rating":3,"comment":"Very unhappy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Chloe Morales","reviewerEmail":"chloe.morales@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Ava Harrison","reviewerEmail":"ava.harrison@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Nicholas Bailey","reviewerEmail":"nicholas.bailey@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-118',
  'Attitude Super Leaves Hand Soap',
  'attitude-super-leaves-hand-soap',
  8.99,
  18.49,
  'Attitude Super Leaves Hand Soap is a natural and nourishing hand soap enriched with the goodness of super leaves. It cleanses and moisturizes your hands, leaving them feeling fresh and soft.',
  'Attitude',
  'SKI-ATT-ATT-118',
  94,
  3.19,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/1.webp","https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/2.webp","https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/3.webp"]',
  'https://cdn.dummyjson.com/product-images/skin-care/attitude-super-leaves-hand-soap/thumbnail.webp',
  '6 months warranty',
  'Ships overnight',
  'In Stock',
  '60 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"14.05 x 8.3 x 16.62 cm","Tags":"personal care, hand soap"}',
  '[{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Liam Garcia","reviewerEmail":"liam.garcia@x.dummyjson.com"},{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Victoria McDonald","reviewerEmail":"victoria.mcdonald@x.dummyjson.com"},{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Hannah Robinson","reviewerEmail":"hannah.robinson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-119',
  'Olay Ultra Moisture Shea Butter Body Wash',
  'olay-ultra-moisture-shea-butter-body-wash',
  12.99,
  16.39,
  'Olay Ultra Moisture Shea Butter Body Wash is a luxurious body wash that hydrates and nourishes your skin with the moisturizing power of shea butter. Enjoy a rich lather and silky-smooth skin.',
  'Olay',
  'SKI-OLA-OLA-119',
  34,
  4.51,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/1.webp","https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/2.webp","https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/3.webp"]',
  'https://cdn.dummyjson.com/product-images/skin-care/olay-ultra-moisture-shea-butter-body-wash/thumbnail.webp',
  '1 year warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '30 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"25.23 x 28.33 x 11.89 cm","Tags":"personal care, body wash"}',
  '[{"rating":4,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Abigail Rivera","reviewerEmail":"abigail.rivera@x.dummyjson.com"},{"rating":4,"comment":"Great value for money!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Hunter Gordon","reviewerEmail":"hunter.gordon@x.dummyjson.com"},{"rating":4,"comment":"Very pleased!","date":"2025-04-30T09:41:02.053Z","reviewerName":"Zoe Bennett","reviewerEmail":"zoe.bennett@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-120',
  'Vaseline Men Body and Face Lotion',
  'vaseline-men-body-and-face-lotion',
  9.99,
  13.39,
  'Vaseline Men Body and Face Lotion is a specially formulated lotion designed to provide long-lasting moisture to men''s skin. It absorbs quickly and helps keep the skin hydrated and healthy.',
  'Vaseline',
  'SKI-VAS-VAS-120',
  95,
  3.16,
  'cat-5',
  '["https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/1.webp","https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/2.webp","https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/3.webp"]',
  'https://cdn.dummyjson.com/product-images/skin-care/vaseline-men-body-and-face-lotion/thumbnail.webp',
  'Lifetime warranty',
  'Ships overnight',
  'In Stock',
  '90 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"21.83 x 17.38 x 24.76 cm","Tags":"personal care, body lotion"}',
  '[{"rating":4,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Aria Ferguson","reviewerEmail":"aria.ferguson@x.dummyjson.com"},{"rating":5,"comment":"Very pleased!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Nova Cooper","reviewerEmail":"nova.cooper@x.dummyjson.com"},{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Madison Collins","reviewerEmail":"madison.collins@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-154',
  'Black Sun Glasses',
  'black-sun-glasses',
  29.99,
  4.94,
  'The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.',
  'Fashion Shades',
  'SUN-FAS-BLA-154',
  60,
  4.41,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp","https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/2.webp","https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/3.webp"]',
  'https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/thumbnail.webp',
  'No warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '7 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"18.51 x 15.69 x 10.11 cm","Tags":"eyewear, sunglasses"}',
  '[{"rating":3,"comment":"Would not recommend!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Jonathan Pierce","reviewerEmail":"jonathan.pierce@x.dummyjson.com"},{"rating":2,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Owen Fisher","reviewerEmail":"owen.fisher@x.dummyjson.com"},{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Samantha Martinez","reviewerEmail":"samantha.martinez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-155',
  'Classic Sun Glasses',
  'classic-sun-glasses',
  24.99,
  4.94,
  'The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions.',
  'Fashion Shades',
  'SUN-FAS-CLA-155',
  1,
  3.86,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/1.webp","https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/2.webp","https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/3.webp"]',
  'https://cdn.dummyjson.com/product-images/sunglasses/classic-sun-glasses/thumbnail.webp',
  '6 months warranty',
  'Ships in 1 month',
  'Low Stock',
  '90 days return policy',
  '{"Weight":"8 kg","Dimensions (W x H x D)":"19.87 x 16.73 x 11.07 cm","Tags":"eyewear, sunglasses"}',
  '[{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Logan Lee","reviewerEmail":"logan.lee@x.dummyjson.com"},{"rating":3,"comment":"Very dissatisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Jack Ward","reviewerEmail":"jack.ward@x.dummyjson.com"},{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Julian James","reviewerEmail":"julian.james@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-156',
  'Green and Black Glasses',
  'green-and-black-glasses',
  34.99,
  1.01,
  'The Green and Black Glasses feature a bold combination of green and black colors, adding a touch of vibrancy to your eyewear collection. They are both stylish and eye-catching.',
  'Fashion Shades',
  'SUN-FAS-GRE-156',
  24,
  4.55,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/1.webp","https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/2.webp","https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/3.webp"]',
  'https://cdn.dummyjson.com/product-images/sunglasses/green-and-black-glasses/thumbnail.webp',
  '1 year warranty',
  'Ships overnight',
  'In Stock',
  '30 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"26.13 x 9.8 x 25.94 cm","Tags":"eyewear, sunglasses"}',
  '[{"rating":3,"comment":"Waste of money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Ava Taylor","reviewerEmail":"ava.taylor@x.dummyjson.com"},{"rating":3,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Owen Sullivan","reviewerEmail":"owen.sullivan@x.dummyjson.com"},{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Victoria McDonald","reviewerEmail":"victoria.mcdonald@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-157',
  'Party Glasses',
  'party-glasses',
  19.99,
  11.22,
  'The Party Glasses are designed to add flair to your party outfit. With unique shapes or colorful frames, they''re perfect for adding a playful touch to your look during celebrations.',
  'Fashion Fun',
  'SUN-FAS-PAR-157',
  86,
  2.79,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/1.webp","https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/2.webp","https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/3.webp"]',
  'https://cdn.dummyjson.com/product-images/sunglasses/party-glasses/thumbnail.webp',
  '3 months warranty',
  'Ships overnight',
  'In Stock',
  '7 days return policy',
  '{"Weight":"9 kg","Dimensions (W x H x D)":"19.59 x 22.06 x 27.53 cm","Tags":"eyewear, party glasses"}',
  '[{"rating":5,"comment":"Very pleased!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Levi Hicks","reviewerEmail":"levi.hicks@x.dummyjson.com"},{"rating":5,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Ariana Ross","reviewerEmail":"ariana.ross@x.dummyjson.com"},{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Samantha Howard","reviewerEmail":"samantha.howard@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-158',
  'Sunglasses',
  'sunglasses',
  22.99,
  1.51,
  'The Sunglasses offer a classic and simple design with a focus on functionality. These sunglasses provide essential UV protection while maintaining a timeless look.',
  'Fashion Shades',
  'SUN-FAS-SUN-158',
  27,
  3.02,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/1.webp","https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/2.webp","https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/3.webp"]',
  'https://cdn.dummyjson.com/product-images/sunglasses/sunglasses/thumbnail.webp',
  '3 year warranty',
  'Ships in 3-5 business days',
  'In Stock',
  '60 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"16.15 x 24.59 x 10.31 cm","Tags":"eyewear, sunglasses"}',
  '[{"rating":5,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Olivia Wilson","reviewerEmail":"olivia.wilson@x.dummyjson.com"},{"rating":2,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Lillian Bishop","reviewerEmail":"lillian.bishop@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Leah Henderson","reviewerEmail":"leah.henderson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-162',
  'Blue Frock',
  'blue-frock',
  29.99,
  12.13,
  'The Blue Frock is a charming and stylish dress for various occasions. With a vibrant blue color and a comfortable design, it adds a touch of elegance to your wardrobe.',
  'Generic',
  'TOP-BRD-BLU-162',
  52,
  4.17,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/tops/blue-frock/1.webp","https://cdn.dummyjson.com/product-images/tops/blue-frock/2.webp","https://cdn.dummyjson.com/product-images/tops/blue-frock/3.webp","https://cdn.dummyjson.com/product-images/tops/blue-frock/4.webp"]',
  'https://cdn.dummyjson.com/product-images/tops/blue-frock/thumbnail.webp',
  'Lifetime warranty',
  'Ships in 2 weeks',
  'In Stock',
  '60 days return policy',
  '{"Weight":"5 kg","Dimensions (W x H x D)":"24.25 x 5.91 x 8.79 cm","Tags":"clothing, dresses"}',
  '[{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Victoria McDonald","reviewerEmail":"victoria.mcdonald@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Benjamin Foster","reviewerEmail":"benjamin.foster@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Addison Ward","reviewerEmail":"addison.ward@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-163',
  'Girl Summer Dress',
  'girl-summer-dress',
  19.99,
  19.2,
  'The Girl Summer Dress is a cute and breezy dress designed for warm weather. With playful patterns and lightweight fabric, it''s perfect for keeping cool and stylish during the summer.',
  'Generic',
  'TOP-BRD-GIR-163',
  43,
  4.77,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/1.webp","https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/2.webp","https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/3.webp","https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/4.webp"]',
  'https://cdn.dummyjson.com/product-images/tops/girl-summer-dress/thumbnail.webp',
  'Lifetime warranty',
  'Ships in 1 month',
  'In Stock',
  '60 days return policy',
  '{"Weight":"5 kg","Dimensions (W x H x D)":"26.19 x 20.65 x 10.1 cm","Tags":"clothing, girls'' dresses"}',
  '[{"rating":5,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Mason Pearson","reviewerEmail":"mason.pearson@x.dummyjson.com"},{"rating":4,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Aubrey Garcia","reviewerEmail":"aubrey.garcia@x.dummyjson.com"},{"rating":4,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Charlotte Davis","reviewerEmail":"charlotte.davis@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-164',
  'Gray Dress',
  'gray-dress',
  34.99,
  14.28,
  'The Gray Dress is a versatile and chic option for various occasions. With a neutral gray color, it can be dressed up or down, making it a wardrobe staple for any fashion-forward individual.',
  'Generic',
  'TOP-BRD-GRA-164',
  55,
  2.72,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/tops/gray-dress/1.webp","https://cdn.dummyjson.com/product-images/tops/gray-dress/2.webp","https://cdn.dummyjson.com/product-images/tops/gray-dress/3.webp","https://cdn.dummyjson.com/product-images/tops/gray-dress/4.webp"]',
  'https://cdn.dummyjson.com/product-images/tops/gray-dress/thumbnail.webp',
  '1 month warranty',
  'Ships in 1 month',
  'In Stock',
  '90 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"11.91 x 25.72 x 18.55 cm","Tags":"clothing, dresses"}',
  '[{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Brayden Fleming","reviewerEmail":"brayden.fleming@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Michael Johnson","reviewerEmail":"michael.johnson@x.dummyjson.com"},{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Evelyn Sanchez","reviewerEmail":"evelyn.sanchez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-165',
  'Short Frock',
  'short-frock',
  24.99,
  13.45,
  'The Short Frock is a playful and trendy dress with a shorter length. Ideal for casual outings or special occasions, it combines style and comfort for a fashionable look.',
  'Generic',
  'TOP-BRD-SHO-165',
  22,
  3.23,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/tops/short-frock/1.webp","https://cdn.dummyjson.com/product-images/tops/short-frock/2.webp","https://cdn.dummyjson.com/product-images/tops/short-frock/3.webp","https://cdn.dummyjson.com/product-images/tops/short-frock/4.webp"]',
  'https://cdn.dummyjson.com/product-images/tops/short-frock/thumbnail.webp',
  '1 year warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '30 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"24.29 x 6.79 x 28.12 cm","Tags":"clothing, dresses"}',
  '[{"rating":3,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Gabriel Hayes","reviewerEmail":"gabriel.hayes@x.dummyjson.com"},{"rating":5,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Samantha Howard","reviewerEmail":"samantha.howard@x.dummyjson.com"},{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Luke Cooper","reviewerEmail":"luke.cooper@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-166',
  'Tartan Dress',
  'tartan-dress',
  39.99,
  12.95,
  'The Tartan Dress features a classic tartan pattern, bringing a timeless and sophisticated touch to your wardrobe. Perfect for fall and winter, it adds a hint of traditional charm.',
  'Generic',
  'TOP-BRD-TAR-166',
  73,
  4.05,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/tops/tartan-dress/1.webp","https://cdn.dummyjson.com/product-images/tops/tartan-dress/2.webp","https://cdn.dummyjson.com/product-images/tops/tartan-dress/3.webp","https://cdn.dummyjson.com/product-images/tops/tartan-dress/4.webp"]',
  'https://cdn.dummyjson.com/product-images/tops/tartan-dress/thumbnail.webp',
  '1 month warranty',
  'Ships overnight',
  'In Stock',
  'No return policy',
  '{"Weight":"8 kg","Dimensions (W x H x D)":"23.14 x 12.44 x 12.67 cm","Tags":"clothing, dresses"}',
  '[{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Mason Pearson","reviewerEmail":"mason.pearson@x.dummyjson.com"},{"rating":3,"comment":"Not as described!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Luke Cooper","reviewerEmail":"luke.cooper@x.dummyjson.com"},{"rating":4,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"William Lopez","reviewerEmail":"william.lopez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-172',
  'Blue Women''s Handbag',
  'blue-womens-handbag',
  49.99,
  17.88,
  'The Blue Women''s Handbag is a stylish and spacious accessory for everyday use. With a vibrant blue color and multiple compartments, it combines fashion and functionality.',
  'Fashionista',
  'WOM-FAS-BLU-172',
  76,
  2.92,
  'cat-4',
  '["https://cdn.dummyjson.com/product-images/womens-bags/blue-women''s-handbag/1.webp","https://cdn.dummyjson.com/product-images/womens-bags/blue-women''s-handbag/2.webp","https://cdn.dummyjson.com/product-images/womens-bags/blue-women''s-handbag/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-bags/blue-women''s-handbag/thumbnail.webp',
  '1 year warranty',
  'Ships in 1 week',
  'In Stock',
  '7 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"14.12 x 11.89 x 25.69 cm","Tags":"fashion accessories, handbags"}',
  '[{"rating":3,"comment":"Waste of money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Grace Perry","reviewerEmail":"grace.perry@x.dummyjson.com"},{"rating":3,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Evelyn Sanchez","reviewerEmail":"evelyn.sanchez@x.dummyjson.com"},{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Eli Ward","reviewerEmail":"eli.ward@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-173',
  'Heshe Women''s Leather Bag',
  'heshe-womens-leather-bag',
  129.99,
  3.87,
  'The Heshe Women''s Leather Bag is a luxurious and high-quality leather bag for the sophisticated woman. With a timeless design and durable craftsmanship, it''s a versatile accessory.',
  'Heshe',
  'WOM-HES-HES-173',
  99,
  4.92,
  'cat-4',
  '["https://cdn.dummyjson.com/product-images/womens-bags/heshe-women''s-leather-bag/1.webp","https://cdn.dummyjson.com/product-images/womens-bags/heshe-women''s-leather-bag/2.webp","https://cdn.dummyjson.com/product-images/womens-bags/heshe-women''s-leather-bag/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-bags/heshe-women''s-leather-bag/thumbnail.webp',
  '5 year warranty',
  'Ships overnight',
  'In Stock',
  '90 days return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"28.66 x 20.56 x 6.62 cm","Tags":"fashion accessories, leather bags"}',
  '[{"rating":5,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Hunter Gordon","reviewerEmail":"hunter.gordon@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Mason Parker","reviewerEmail":"mason.parker@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"William Gonzalez","reviewerEmail":"william.gonzalez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-174',
  'Prada Women Bag',
  'prada-women-bag',
  599.99,
  14.09,
  'The Prada Women Bag is an iconic designer bag that exudes elegance and luxury. Crafted with precision and featuring the Prada logo, it''s a statement piece for fashion enthusiasts.',
  'Prada',
  'WOM-PRA-PRA-174',
  75,
  2.71,
  'cat-4',
  '["https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/1.webp","https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/2.webp","https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-bags/prada-women-bag/thumbnail.webp',
  '3 year warranty',
  'Ships in 1-2 business days',
  'In Stock',
  '60 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"21.84 x 22.19 x 13.41 cm","Tags":"fashion accessories, designer bags"}',
  '[{"rating":2,"comment":"Would not buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Caleb Perkins","reviewerEmail":"caleb.perkins@x.dummyjson.com"},{"rating":4,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Carter Baker","reviewerEmail":"carter.baker@x.dummyjson.com"},{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Lucas Ramirez","reviewerEmail":"lucas.ramirez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-175',
  'White Faux Leather Backpack',
  'white-faux-leather-backpack',
  39.99,
  15.2,
  'The White Faux Leather Backpack is a trendy and practical backpack for the modern woman. With a sleek white design and ample storage space, it''s perfect for both casual and on-the-go styles.',
  'Urban Chic',
  'WOM-URB-WHI-175',
  39,
  3.36,
  'cat-4',
  '["https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp","https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/2.webp","https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/thumbnail.webp',
  '2 year warranty',
  'Ships in 1 week',
  'In Stock',
  '90 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"14.31 x 23.29 x 28.91 cm","Tags":"fashion accessories, backpacks"}',
  '[{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Ava Harrison","reviewerEmail":"ava.harrison@x.dummyjson.com"},{"rating":1,"comment":"Not as described!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Liam Garcia","reviewerEmail":"liam.garcia@x.dummyjson.com"},{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Cameron Perez","reviewerEmail":"cameron.perez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-176',
  'Women Handbag Black',
  'women-handbag-black',
  59.99,
  11.63,
  'The Women Handbag in Black is a classic and versatile accessory that complements various outfits. With a timeless black color and functional design, it''s a must-have in every woman''s wardrobe.',
  'Elegance Collection',
  'WOM-ELE-WOM-176',
  11,
  2.89,
  'cat-4',
  '["https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/1.webp","https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/2.webp","https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-bags/women-handbag-black/thumbnail.webp',
  'Lifetime warranty',
  'Ships in 1 month',
  'In Stock',
  '60 days return policy',
  '{"Weight":"6 kg","Dimensions (W x H x D)":"29.76 x 12.34 x 15.82 cm","Tags":"fashion accessories, handbags"}',
  '[{"rating":4,"comment":"Very pleased!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Natalie Price","reviewerEmail":"natalie.price@x.dummyjson.com"},{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Emily Johnson","reviewerEmail":"emily.johnson@x.dummyjson.com"},{"rating":1,"comment":"Waste of money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Henry Hill","reviewerEmail":"henry.hill@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-177',
  'Black Women''s Gown',
  'black-womens-gown',
  129.99,
  10.48,
  'The Black Women''s Gown is an elegant and timeless evening gown. With a sleek black design, it''s perfect for formal events and special occasions, exuding sophistication and style.',
  'Generic',
  'WOM-BRD-BLA-177',
  25,
  3.64,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-dresses/black-women''s-gown/1.webp","https://cdn.dummyjson.com/product-images/womens-dresses/black-women''s-gown/2.webp","https://cdn.dummyjson.com/product-images/womens-dresses/black-women''s-gown/3.webp","https://cdn.dummyjson.com/product-images/womens-dresses/black-women''s-gown/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-dresses/black-women''s-gown/thumbnail.webp',
  'Lifetime warranty',
  'Ships in 1 week',
  'In Stock',
  'No return policy',
  '{"Weight":"2 kg","Dimensions (W x H x D)":"7.86 x 9.02 x 25.82 cm","Tags":"clothing, gowns"}',
  '[{"rating":4,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Ethan Fletcher","reviewerEmail":"ethan.fletcher@x.dummyjson.com"},{"rating":3,"comment":"Very dissatisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Julian Newton","reviewerEmail":"julian.newton@x.dummyjson.com"},{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Savannah Gomez","reviewerEmail":"savannah.gomez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-178',
  'Corset Leather With Skirt',
  'corset-leather-with-skirt',
  89.99,
  16.26,
  'The Corset Leather With Skirt is a bold and edgy ensemble that combines a stylish corset with a matching skirt. Ideal for fashion-forward individuals, it makes a statement at any event.',
  'Generic',
  'WOM-BRD-COR-178',
  30,
  3.05,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/1.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/2.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/3.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-dresses/corset-leather-with-skirt/thumbnail.webp',
  '2 year warranty',
  'Ships overnight',
  'In Stock',
  '30 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"6.01 x 12.6 x 11.62 cm","Tags":"clothing, corsets, skirts"}',
  '[{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Natalie Price","reviewerEmail":"natalie.price@x.dummyjson.com"},{"rating":4,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Sophia Jones","reviewerEmail":"sophia.jones@x.dummyjson.com"},{"rating":4,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Leo Rivera","reviewerEmail":"leo.rivera@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-179',
  'Corset With Black Skirt',
  'corset-with-black-skirt',
  79.99,
  15.06,
  'The Corset With Black Skirt is a chic and versatile outfit that pairs a fashionable corset with a classic black skirt. It offers a trendy and coordinated look for various occasions.',
  'Generic',
  'WOM-BRD-COR-179',
  33,
  4.52,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/1.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/2.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/3.webp","https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-dresses/corset-with-black-skirt/thumbnail.webp',
  '1 month warranty',
  'Ships in 1 week',
  'In Stock',
  'No return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"17.56 x 28.42 x 23.95 cm","Tags":"clothing, corsets, skirts"}',
  '[{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Lucas Allen","reviewerEmail":"lucas.allen@x.dummyjson.com"},{"rating":2,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Benjamin Wilson","reviewerEmail":"benjamin.wilson@x.dummyjson.com"},{"rating":5,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Elena Long","reviewerEmail":"elena.long@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-180',
  'Dress Pea',
  'dress-pea',
  49.99,
  17.68,
  'The Dress Pea is a stylish and comfortable dress with a pea pattern. Perfect for casual outings, it adds a playful and fun element to your wardrobe, making it a great choice for day-to-day wear.',
  'Generic',
  'WOM-BRD-DRE-180',
  6,
  4.88,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/1.webp","https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/2.webp","https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/3.webp","https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-dresses/dress-pea/thumbnail.webp',
  '2 year warranty',
  'Ships overnight',
  'Low Stock',
  '90 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"28.51 x 20.99 x 12.58 cm","Tags":"clothing, dresses"}',
  '[{"rating":4,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Harper Turner","reviewerEmail":"harper.turner@x.dummyjson.com"},{"rating":1,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Luna Russell","reviewerEmail":"luna.russell@x.dummyjson.com"},{"rating":2,"comment":"Would not buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Michael Johnson","reviewerEmail":"michael.johnson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-181',
  'Marni Red & Black Suit',
  'marni-red-&-black-suit',
  179.99,
  19.02,
  'The Marni Red & Black Suit is a sophisticated and fashion-forward suit ensemble. With a combination of red and black tones, it showcases a modern design for a bold and confident look.',
  'Generic',
  'WOM-BRD-MAR-181',
  62,
  4.48,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/1.webp","https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/2.webp","https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/3.webp","https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-dresses/marni-red-&-black-suit/thumbnail.webp',
  '5 year warranty',
  'Ships in 2 weeks',
  'In Stock',
  '90 days return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"26.02 x 9.93 x 25.48 cm","Tags":"clothing, suits"}',
  '[{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Avery Perez","reviewerEmail":"avery.perez@x.dummyjson.com"},{"rating":3,"comment":"Very disappointed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Scarlett Wright","reviewerEmail":"scarlett.wright@x.dummyjson.com"},{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Claire Foster","reviewerEmail":"claire.foster@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-182',
  'Green Crystal Earring',
  'green-crystal-earring',
  29.99,
  15.24,
  'The Green Crystal Earring is a dazzling accessory that features a vibrant green crystal. With a classic design, it adds a touch of elegance to your ensemble, perfect for formal or special occasions.',
  'Generic',
  'WOM-BRD-GRE-182',
  54,
  3.96,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/1.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/2.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-jewellery/green-crystal-earring/thumbnail.webp',
  '5 year warranty',
  'Ships in 3-5 business days',
  'In Stock',
  '60 days return policy',
  '{"Weight":"2 kg","Dimensions (W x H x D)":"14.61 x 22.92 x 12.52 cm","Tags":"fashion accessories, earrings"}',
  '[{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Michael Williams","reviewerEmail":"michael.williams@x.dummyjson.com"},{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Samantha Howard","reviewerEmail":"samantha.howard@x.dummyjson.com"},{"rating":4,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Xavier Wright","reviewerEmail":"xavier.wright@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-183',
  'Green Oval Earring',
  'green-oval-earring',
  24.99,
  15.18,
  'The Green Oval Earring is a stylish and versatile accessory with a unique oval shape. Whether for casual or dressy occasions, its green hue and contemporary design make it a standout piece.',
  'Generic',
  'WOM-BRD-GRE-183',
  73,
  3.57,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/1.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/2.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-jewellery/green-oval-earring/thumbnail.webp',
  '3 months warranty',
  'Ships in 3-5 business days',
  'In Stock',
  '60 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"8.48 x 6.24 x 5.72 cm","Tags":"fashion accessories, earrings"}',
  '[{"rating":3,"comment":"Would not buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Elena Long","reviewerEmail":"elena.long@x.dummyjson.com"},{"rating":5,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Layla Sullivan","reviewerEmail":"layla.sullivan@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Xavier Wright","reviewerEmail":"xavier.wright@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-184',
  'Tropical Earring',
  'tropical-earring',
  19.99,
  0.76,
  'The Tropical Earring is a fun and playful accessory inspired by tropical elements. Featuring vibrant colors and a lively design, it''s perfect for adding a touch of summer to your look.',
  'Generic',
  'WOM-BRD-TRO-184',
  1,
  4.4,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/1.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/2.webp","https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-jewellery/tropical-earring/thumbnail.webp',
  '3 year warranty',
  'Ships in 1-2 business days',
  'Low Stock',
  '7 days return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"14.99 x 15.76 x 16.09 cm","Tags":"fashion accessories, earrings"}',
  '[{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Alexander Jones","reviewerEmail":"alexander.jones@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Eli Ward","reviewerEmail":"eli.ward@x.dummyjson.com"},{"rating":1,"comment":"Very unhappy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Carter Rivera","reviewerEmail":"carter.rivera@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-185',
  'Black & Brown Slipper',
  'black-&-brown-slipper',
  19.99,
  3.33,
  'The Black & Brown Slipper is a comfortable and stylish choice for casual wear. Featuring a blend of black and brown colors, it adds a touch of sophistication to your relaxation.',
  'Comfort Trends',
  'WOM-COM-BLA-185',
  3,
  2.53,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/1.webp","https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/2.webp","https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/3.webp","https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-shoes/black-&-brown-slipper/thumbnail.webp',
  'Lifetime warranty',
  'Ships in 1 month',
  'Low Stock',
  '60 days return policy',
  '{"Weight":"5 kg","Dimensions (W x H x D)":"21.35 x 26.21 x 17 cm","Tags":"footwear, slippers"}',
  '[{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Isaac Lawrence","reviewerEmail":"isaac.lawrence@x.dummyjson.com"},{"rating":2,"comment":"Not worth the price!","date":"2025-04-30T09:41:02.054Z","reviewerName":"William Gonzalez","reviewerEmail":"william.gonzalez@x.dummyjson.com"},{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Sophia Jones","reviewerEmail":"sophia.jones@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-186',
  'Calvin Klein Heel Shoes',
  'calvin-klein-heel-shoes',
  79.99,
  3.19,
  'Calvin Klein Heel Shoes are elegant and sophisticated, designed for formal occasions. With a classic design and high-quality materials, they complement your stylish ensemble.',
  'Calvin Klein',
  'WOM-CAL-CAL-186',
  93,
  4.92,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/1.webp","https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/2.webp","https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/3.webp","https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-shoes/calvin-klein-heel-shoes/thumbnail.webp',
  '2 year warranty',
  'Ships in 1 week',
  'In Stock',
  '60 days return policy',
  '{"Weight":"6 kg","Dimensions (W x H x D)":"29.12 x 20.94 x 20.65 cm","Tags":"footwear, heel shoes"}',
  '[{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Maya Reed","reviewerEmail":"maya.reed@x.dummyjson.com"},{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Grace Perry","reviewerEmail":"grace.perry@x.dummyjson.com"},{"rating":1,"comment":"Not as described!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Eleanor Collins","reviewerEmail":"eleanor.collins@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-187',
  'Golden Shoes Woman',
  'golden-shoes-woman',
  49.99,
  13.93,
  'The Golden Shoes for Women are a glamorous choice for special occasions. Featuring a golden hue and stylish design, they add a touch of luxury to your outfit.',
  'Fashion Diva',
  'WOM-FAS-GOL-187',
  88,
  3.26,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/1.webp","https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/2.webp","https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/3.webp","https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-shoes/golden-shoes-woman/thumbnail.webp',
  '6 months warranty',
  'Ships in 2 weeks',
  'In Stock',
  '7 days return policy',
  '{"Weight":"4 kg","Dimensions (W x H x D)":"16.38 x 20.06 x 8.8 cm","Tags":"footwear, women''s shoes"}',
  '[{"rating":4,"comment":"Excellent quality!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Nolan Gonzalez","reviewerEmail":"nolan.gonzalez@x.dummyjson.com"},{"rating":5,"comment":"Very pleased!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Brayden Fleming","reviewerEmail":"brayden.fleming@x.dummyjson.com"},{"rating":4,"comment":"Very pleased!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Eleanor Tyler","reviewerEmail":"eleanor.tyler@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-188',
  'Pampi Shoes',
  'pampi-shoes',
  29.99,
  14.14,
  'Pampi Shoes offer a blend of comfort and style for everyday use. With a versatile design, they are suitable for various casual occasions, providing a trendy and relaxed look.',
  'Pampi',
  'WOM-PAM-PAM-188',
  49,
  3.05,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/1.webp","https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/2.webp","https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/3.webp","https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-shoes/pampi-shoes/thumbnail.webp',
  'No warranty',
  'Ships in 1 week',
  'In Stock',
  '60 days return policy',
  '{"Weight":"7 kg","Dimensions (W x H x D)":"29.43 x 22.65 x 16.12 cm","Tags":"footwear, casual shoes"}',
  '[{"rating":4,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Nathan Reed","reviewerEmail":"nathan.reed@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Connor Baker","reviewerEmail":"connor.baker@x.dummyjson.com"},{"rating":5,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Noah Lewis","reviewerEmail":"noah.lewis@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-189',
  'Red Shoes',
  'red-shoes',
  34.99,
  17.69,
  'The Red Shoes make a bold statement with their vibrant red color. Whether for a party or a casual outing, these shoes add a pop of color and style to your wardrobe.',
  'Fashion Express',
  'WOM-FAS-SHO-189',
  7,
  3.25,
  'cat-3',
  '["https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/1.webp","https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/2.webp","https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/3.webp","https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/4.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-shoes/red-shoes/thumbnail.webp',
  'No warranty',
  'Ships in 1 month',
  'Low Stock',
  '60 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"15.21 x 11.62 x 22.63 cm","Tags":"footwear, women''s shoes"}',
  '[{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Isabella Anderson","reviewerEmail":"isabella.anderson@x.dummyjson.com"},{"rating":4,"comment":"Awesome product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Luna Perez","reviewerEmail":"luna.perez@x.dummyjson.com"},{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Savannah Gomez","reviewerEmail":"savannah.gomez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-190',
  'IWC Ingenieur Automatic Steel',
  'iwc-ingenieur-automatic-steel',
  4999.99,
  9.45,
  'The IWC Ingenieur Automatic Steel watch is a durable and sophisticated timepiece. With a stainless steel case and automatic movement, it combines precision and style for watch enthusiasts.',
  'IWC',
  'WOM-IWC-ING-190',
  90,
  2.93,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/1.webp","https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/2.webp","https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-watches/iwc-ingenieur-automatic-steel/thumbnail.webp',
  '1 year warranty',
  'Ships overnight',
  'In Stock',
  'No return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"24.77 x 24.66 x 6.09 cm","Tags":"watches, luxury watches"}',
  '[{"rating":3,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Gabriel Adams","reviewerEmail":"gabriel.adams@x.dummyjson.com"},{"rating":5,"comment":"Great value for money!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Evan Reed","reviewerEmail":"evan.reed@x.dummyjson.com"},{"rating":3,"comment":"Would not buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Clara Berry","reviewerEmail":"clara.berry@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-191',
  'Rolex Cellini Moonphase',
  'rolex-cellini-moonphase-1',
  15999.99,
  4.11,
  'The Rolex Cellini Moonphase watch is a masterpiece of horology. Featuring a moon phase complication, it showcases the craftsmanship and elegance that Rolex is renowned for.',
  'Rolex',
  'WOM-ROL-ROL-191',
  52,
  3.83,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/1.webp","https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/2.webp","https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-watches/rolex-cellini-moonphase/thumbnail.webp',
  '1 month warranty',
  'Ships in 1 week',
  'In Stock',
  '30 days return policy',
  '{"Weight":"10 kg","Dimensions (W x H x D)":"12.5 x 20.63 x 25.04 cm","Tags":"watches, luxury watches"}',
  '[{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Gabriel Hayes","reviewerEmail":"gabriel.hayes@x.dummyjson.com"},{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Logan Torres","reviewerEmail":"logan.torres@x.dummyjson.com"},{"rating":1,"comment":"Disappointing product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Isabella Jackson","reviewerEmail":"isabella.jackson@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-192',
  'Rolex Datejust Women',
  'rolex-datejust-women',
  10999.99,
  15.94,
  'The Rolex Datejust Women''s watch is an iconic timepiece designed for women. With a timeless design and a date complication, it offers both elegance and functionality.',
  'Rolex',
  'WOM-ROL-ROL-192',
  4,
  2.86,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/1.webp","https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/2.webp","https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-watches/rolex-datejust-women/thumbnail.webp',
  '5 year warranty',
  'Ships in 2 weeks',
  'Low Stock',
  'No return policy',
  '{"Weight":"3 kg","Dimensions (W x H x D)":"23.23 x 7.19 x 28.95 cm","Tags":"watches, luxury watches, women''s watches"}',
  '[{"rating":3,"comment":"Not as described!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Benjamin Wilson","reviewerEmail":"benjamin.wilson@x.dummyjson.com"},{"rating":5,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Madison Collins","reviewerEmail":"madison.collins@x.dummyjson.com"},{"rating":4,"comment":"Very satisfied!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Lucas Gray","reviewerEmail":"lucas.gray@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-193',
  'Watch Gold for Women',
  'watch-gold-for-women',
  799.99,
  18.34,
  'The Gold Women''s Watch is a stunning accessory that combines luxury and style. Featuring a gold-plated case and a chic design, it adds a touch of glamour to any outfit.',
  'Fashion Gold',
  'WOM-FAS-WAT-193',
  0,
  4.24,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/1.webp","https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/2.webp","https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-watches/watch-gold-for-women/thumbnail.webp',
  '2 year warranty',
  'Ships in 1-2 business days',
  'Out of Stock',
  '60 days return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"18.85 x 28.59 x 7.21 cm","Tags":"watches, women''s watches"}',
  '[{"rating":4,"comment":"Highly impressed!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Elena Baker","reviewerEmail":"elena.baker@x.dummyjson.com"},{"rating":4,"comment":"Would buy again!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Avery Barnes","reviewerEmail":"avery.barnes@x.dummyjson.com"},{"rating":5,"comment":"Great product!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Evelyn Sanchez","reviewerEmail":"evelyn.sanchez@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-194',
  'Women''s Wrist Watch',
  'womens-wrist-watch',
  129.99,
  12.6,
  'The Women''s Wrist Watch is a versatile and fashionable timepiece for everyday wear. With a comfortable strap and a simple yet elegant design, it complements various styles.',
  'Fashion Co.',
  'WOM-FAS-WOM-194',
  12,
  3.52,
  'cat-1',
  '["https://cdn.dummyjson.com/product-images/womens-watches/women''s-wrist-watch/1.webp","https://cdn.dummyjson.com/product-images/womens-watches/women''s-wrist-watch/2.webp","https://cdn.dummyjson.com/product-images/womens-watches/women''s-wrist-watch/3.webp"]',
  'https://cdn.dummyjson.com/product-images/womens-watches/women''s-wrist-watch/thumbnail.webp',
  '1 year warranty',
  'Ships in 2 weeks',
  'In Stock',
  'No return policy',
  '{"Weight":"1 kg","Dimensions (W x H x D)":"26.1 x 22.03 x 21.61 cm","Tags":"watches, women''s watches"}',
  '[{"rating":4,"comment":"Very happy with my purchase!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Harper Kelly","reviewerEmail":"harper.kelly@x.dummyjson.com"},{"rating":5,"comment":"Highly recommended!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Gabriel Bailey","reviewerEmail":"gabriel.bailey@x.dummyjson.com"},{"rating":5,"comment":"Fast shipping!","date":"2025-04-30T09:41:02.054Z","reviewerName":"Natalie Price","reviewerEmail":"natalie.price@x.dummyjson.com"}]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-200',
  'Classic Leather Bifold Wallet',
  'classic-leather-bifold-wallet',
  25,
  5,
  'Premium genuine leather bifold wallet with multiple card slots and a bill compartment.',
  'Hide & Co',
  'ACC-WL-BRN-001',
  50,
  4.5,
  'cat-4',
  '["https://images.unsplash.com/photo-1627124703853-3a6a394c8b9d?auto=format&fit=crop&w=800&q=80"]',
  'https://images.unsplash.com/photo-1627124703853-3a6a394c8b9d?auto=format&fit=crop&w=200&q=80',
  '1 year brand warranty',
  'Standard shipping',
  'In Stock',
  '30 days return policy',
  '{"Material":"Genuine Leather","Slots":"8 Card Slots"}',
  '[]',
  'active'
);
INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  'prod-201',
  'Slim Carbon Fiber Wallet',
  'slim-carbon-fiber-wallet',
  35,
  0,
  'Minimalist card holder wallet made of high-quality carbon fiber and aluminum. Includes money clip.',
  'Ridge Tech',
  'ACC-WL-BLK-002',
  40,
  4.7,
  'cat-4',
  '["https://images.unsplash.com/photo-1590534247854-e97d5e3feef6?auto=format&fit=crop&w=800&q=80"]',
  'https://images.unsplash.com/photo-1590534247854-e97d5e3feef6?auto=format&fit=crop&w=200&q=80',
  '2 years brand warranty',
  'Standard shipping',
  'In Stock',
  '30 days return policy',
  '{"Material":"Carbon Fiber","Type":"Minimalist Card Holder"}',
  '[]',
  'active'
);
