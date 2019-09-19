import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

/* Reducers */
import brandsReducer from './Brands/reducer';
import categoriesReducer from './Categories/reducer';
import listingsReducer from './Listings/reducer';
import productsReducer from './Products/reducer';
import subcategoriesReducer from './Subcategories/reducer';
import offersReducer from './Offers/reducer';
import featuresReducer from './Features/reducers';
import releasesReducer from './Releases/reducer';
import favoriteProductsReducer from './FavoriteProducts/reducer';
import popularProductsReducer from './PopularProducts/reducer';

const inventoryReducer = combineReducers({
  features: featuresReducer,
  brands: brandsReducer,
  categories: categoriesReducer,
  listings: listingsReducer,
  products: productsReducer,
  subcategories: subcategoriesReducer,
  offers: offersReducer,
  releases: releasesReducer,
  favoriteProducts: favoriteProductsReducer,
  popularProducts: popularProductsReducer,
});

export default persistReducer(
  {
    key: 'inventory',
    storage,
    whitelist: ['brands', 'categories', 'subcategories'],
  },
  inventoryReducer,
);
