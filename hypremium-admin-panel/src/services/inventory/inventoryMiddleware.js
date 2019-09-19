import listingsMiddleware from './listings/middleware.js';
import listingProfileMiddleware from './listingProfile/middleware.js';
import brandsMiddleware from './brands/middleware.js';
import categoriesMiddleware from './categories/middleware.js';
import subcategoriesMiddleware from './subcategories/middleware.js';
import productsMiddleware from './products/middleware.js';
import productProfileMiddleware from './productProfile/middleware.js';

export default [
  listingsMiddleware,
  listingProfileMiddleware,
  brandsMiddleware,
  categoriesMiddleware,
  subcategoriesMiddleware,
  productsMiddleware,
  productProfileMiddleware,
];
