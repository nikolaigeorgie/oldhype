import { combineReducers } from 'redux';

import listings from './listings/reducer.js';
import listingProfile from './listingProfile/reducer.js';
import brands from './brands/reducer.js';
import categories from './categories/reducer.js';
import subcategories from './subcategories/reducer.js';
import products from './products/reducer.js';
import productProfile from './productProfile/reducer.js';

export const apiName = 'inventory-service';

const inventory = combineReducers({
  listings,
  listingProfile,
  brands,
  categories,
  subcategories,
  products,
  productProfile,
});

export default inventory;
