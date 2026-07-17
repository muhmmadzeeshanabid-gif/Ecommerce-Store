const fs = require('fs');
const path = require('path');

const categoriesPath = path.join(__dirname, 'categories.json');
const productsPath = path.join(__dirname, 'products.json');
const outputPath = path.join(__dirname, 'seed.sql');

// Load JSON data
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf-8'));
const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

let sqlContent = `-- Seed SQL Script for Supabase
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
`;

// Helper to escape SQL string values
function escapeSqlString(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

// Helper to format values
function formatVal(val, type = 'text') {
  if (val === null || val === undefined) return 'NULL';
  if (type === 'number') return val;
  if (type === 'json') return escapeSqlString(JSON.stringify(val));
  return escapeSqlString(val);
}

// Generate category inserts
const seenCategorySlugs = new Set();
categories.forEach(cat => {
  let uniqueSlug = cat.slug;
  let counter = 1;
  while (seenCategorySlugs.has(uniqueSlug)) {
    uniqueSlug = `${cat.slug}-${counter}`;
    counter++;
  }
  seenCategorySlugs.add(uniqueSlug);

  sqlContent += `INSERT INTO categories (id, name, slug, description, image) VALUES (
  ${formatVal(cat.id)},
  ${formatVal(cat.name)},
  ${formatVal(uniqueSlug)},
  ${formatVal(cat.description)},
  ${formatVal(cat.image)}
);\n`;
});

sqlContent += '\n-- 5. INSERT PRODUCTS\n';

// Generate product inserts
const seenProductSlugs = new Set();
products.forEach(prod => {
  let uniqueSlug = prod.slug;
  let counter = 1;
  while (seenProductSlugs.has(uniqueSlug)) {
    uniqueSlug = `${prod.slug}-${counter}`;
    counter++;
  }
  seenProductSlugs.add(uniqueSlug);

  sqlContent += `INSERT INTO products (
  id, title, slug, price, discount_percentage, description, brand, sku, stock, rating, 
  category_id, images, thumbnail, warranty_information, shipping_information, 
  availability_status, return_policy, specifications, reviews, status
) VALUES (
  ${formatVal(prod.id)},
  ${formatVal(prod.title)},
  ${formatVal(uniqueSlug)},
  ${formatVal(prod.price, 'number')},
  ${formatVal(prod.discountPercentage, 'number')},
  ${formatVal(prod.description)},
  ${formatVal(prod.brand)},
  ${formatVal(prod.sku)},
  ${formatVal(prod.stock, 'number')},
  ${formatVal(prod.rating, 'number')},
  ${formatVal(prod.categoryId)},
  ${formatVal(prod.images, 'json')},
  ${formatVal(prod.thumbnail)},
  ${formatVal(prod.warrantyInformation)},
  ${formatVal(prod.shippingInformation)},
  ${formatVal(prod.availabilityStatus)},
  ${formatVal(prod.returnPolicy)},
  ${formatVal(prod.specifications, 'json')},
  ${formatVal(prod.reviews, 'json')},
  'active'
);\n`;
});

fs.writeFileSync(outputPath, sqlContent, 'utf-8');
console.log(`Successfully generated SQL seed script at ${outputPath}`);
