import categories from './categories.json';
import products from './products.json';

export const fetchApi = async (endpoint, options = {}) => {
  console.log(`[Local Mock API] Fetching: ${endpoint}`);

  try {
    // 1. Get all categories: GET /api/categories
    if (endpoint === '/api/categories') {
      return categories;
    }

    // 2. Get category products: GET /api/categories/${slug}/products?page=${page}&limit=${limit}
    const categoryProductsRegex = /^\/api\/categories\/([^/]+)\/products(?:\?(.*))?$/;
    const catProdMatch = endpoint.match(categoryProductsRegex);
    if (catProdMatch) {
      const catIdentifier = catProdMatch[1];
      const queryStr = catProdMatch[2] || '';
      
      const urlParams = new URLSearchParams(queryStr);
      const page = parseInt(urlParams.get('page')) || 1;
      const limit = parseInt(urlParams.get('limit')) || 20;

      // Find the category
      const category = categories.find(c => c.slug === catIdentifier || c.id === catIdentifier);
      if (!category) {
        throw new Error(`Category not found: ${catIdentifier}`);
      }

      // Filter products by category
      const categoryProducts = products.filter(p => p.categoryId === category.id);
      
      const from = (page - 1) * limit;
      const to = from + limit;
      const paginatedProducts = categoryProducts.slice(from, to);

      return {
        category,
        pagination: {
          total: categoryProducts.length,
          page,
          limit,
          totalPages: Math.ceil(categoryProducts.length / limit)
        },
        data: paginatedProducts
      };
    }

    // 3. Get single product: GET /api/products/${slug}
    const singleProductRegex = /^\/api\/products\/([^/?]+)$/;
    const prodMatch = endpoint.match(singleProductRegex);
    if (prodMatch) {
      const productIdentifier = prodMatch[1];

      const product = products.find(p => p.slug === productIdentifier || p.id === productIdentifier);
      if (!product) {
        throw new Error(`Product not found: ${productIdentifier}`);
      }

      // Recommend 4 random products from the same category
      const categoryProducts = products.filter(p => p.categoryId === product.categoryId && p.id !== product.id);
      const shuffled = [...categoryProducts].sort(() => 0.5 - Math.random());
      const recommendations = shuffled.slice(0, 4);

      return {
        product,
        recommendations
      };
    }

    // 4. Get all products: GET /api/products?page=${page}&limit=${limit}&search=${search}
    const allProductsRegex = /^\/api\/products(?:\?(.*))?$/;
    const allProductsMatch = endpoint.match(allProductsRegex);
    if (allProductsMatch) {
      const queryStr = allProductsMatch[1] || '';
      const urlParams = new URLSearchParams(queryStr);
      
      const page = parseInt(urlParams.get('page')) || 1;
      const limit = parseInt(urlParams.get('limit')) || 20;
      const search = urlParams.get('search') || '';

      let filteredProducts = products;
      if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = products.filter(p => 
          p.title.toLowerCase().includes(searchLower) || 
          p.description.toLowerCase().includes(searchLower)
        );
      }

      const from = (page - 1) * limit;
      const to = from + limit;
      const paginatedProducts = filteredProducts.slice(from, to);

      return {
        pagination: {
          total: filteredProducts.length,
          page,
          limit,
          totalPages: Math.ceil(filteredProducts.length / limit)
        },
        data: paginatedProducts
      };
    }

    throw new Error(`Unsupported API endpoint in mock handler: ${endpoint}`);
  } catch (error) {
    console.error(`Error processing API request for: ${endpoint}`, error);
    throw error;
  }
};


