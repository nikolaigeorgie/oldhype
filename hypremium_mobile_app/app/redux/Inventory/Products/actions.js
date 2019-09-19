import { InventoryService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import {
  createRefreshAction,
  paginatorBuilder,
  newPaginatorBuilder,
} from '../../../lib/ReduxUtils/api-utils';

/* Actions */
export const RECEIVED_PRODUCTS = {
  MAIN: 'HP.INVENTORY.PRODUCTS.MAIN.RECEIVED_DATA',
  BRAND: 'HP.INVENTORY.PRODUCTS.BRAND.RECEIVED_DATA',
  CATEGORY: 'HP.INVENTORY.PRODUCTS.CATEGORY.RECEIVED_DATA',
  POPULAR: 'HP.INVENTORY.PRODUCTS.POPULAR.RECEIVED_DATA',
  RECENT: 'HP.INVENTORY.PRODUCTS.RECENT.RECEIVED_DATA',
  CURATED: 'HP.INVENTORY.PRODUCTS.CURATED.RECEIVED_DATA',
  SEARCH: 'HP.INVENTORY.PRODUCTS.SEARCH.RECEIVED_DATA',
  FAVORITED: 'HP.INVENTORY.PRODUCTS.FAVORITED.RECEIVED_DATA',
  NEW: 'HP.INVENTORY.PRODUCTS.NEW.RECEIVED_DATA',
  NEW_RELEASES: 'HP.INVENTORY.PRODUCTS.NEW_RELEASES.RECEIVED_DATA',
};
export const RESET_PRODUCTS = {
  MAIN: 'HP.INVENTORY.PRODUCTS.MAIN.RESET_DATA',
  BRAND: 'HP.INVENTORY.PRODUCTS.BRAND.RESET_DATA',
  CATEGORY: 'HP.INVENTORY.PRODUCTS.CATEGORY.RESET_DATA',
  POPULAR: 'HP.INVENTORY.PRODUCTS.POPULAR.RESET_DATA',
  RECENT: 'HP.INVENTORY.PRODUCTS.RECENT.RESET_DATA',
  CURATED: 'HP.INVENTORY.PRODUCTS.CURATED.RESET_DATA',
  SEARCH: 'HP.INVENTORY.PRODUCTS.SEARCH.RESET_DATA',
  FAVORITED: 'HP.INVENTORY.PRODUCTS.FAVORITED.RESET_DATA',
  NEW: 'HP.INVENTORY.PRODUCTS.NEW.RESET_DATA',
};

export const RECEIVED_TRENDING_PRODUCTS =
  'HP.INVENTORY.PRODUCTS.TRENDING_PRODUCTS.DATA';
export const RECEIVED_HIGHEST_OFFERS =
  'HP.INVENTORY.PRODUCTS.HIGHEST_OFFERS.DATA';
export const RECEIVED_NEWEST_PRODUCTS =
  'HP.INVENTORY.PRODUCTS.NEWEST_PRODUCTS.DATA';

export const SET_MAIN_FILTERS = 'HP.INVENTORY.PRODUCTS.MAIN.SET_FILTERS';
export const SET_SEARCH_FILTERS = 'HP.INVENTORY.PRODUCTS.SEARCH.SET_FILTERS';
export const SET_SEARCH_QUERY = 'HP.INVENTORY.PRODUCTS.SEARCH.SET_QUERY';
export const REMOVE_FAVORITED = 'REMOVE_FAVORITED';
/* Action Creators */
export const resetMainProducts = createAction(RESET_PRODUCTS.MAIN);
export const receivedMainProducts = createAction(RECEIVED_PRODUCTS.MAIN);

export const resetBrandProducts = createAction(RESET_PRODUCTS.BRAND);
export const receivedBrandProducts = createAction(RECEIVED_PRODUCTS.BRAND);

export const resetCategoryProducts = createAction(RESET_PRODUCTS.CATEGORY);
export const receivedCategoryProducts = createAction(
  RECEIVED_PRODUCTS.CATEGORY,
);

export const resetNewProducts = createAction(RESET_PRODUCTS.NEW);
export const receivedNewProducts = createAction(RECEIVED_PRODUCTS.NEW);

export const setMainFilters = createAction(SET_MAIN_FILTERS);

export const resetPopularProducts = createAction(RESET_PRODUCTS.POPULAR);
export const receivedPopularProducts = createAction(RECEIVED_PRODUCTS.POPULAR);

export const resetRecentProducts = createAction(RESET_PRODUCTS.RECENT);
export const receivedRecentProducts = createAction(RECEIVED_PRODUCTS.RECENT);

export const resetCuratedProducts = createAction(RESET_PRODUCTS.CURATED);
export const receivedCuratedProducts = createAction(RECEIVED_PRODUCTS.CURATED);

export const resetSearchProducts = createAction(RESET_PRODUCTS.SEARCH);
export const receivedSearchProducts = createAction(RECEIVED_PRODUCTS.SEARCH);

export const resetFavoritedProducts = createAction(RESET_PRODUCTS.FAVORITED);
export const receivedFavoritedProducts = createAction(
  RECEIVED_PRODUCTS.FAVORITED,
);

export const setSearchFilters = createAction(SET_SEARCH_FILTERS);
export const setSearchQuery = createAction(SET_SEARCH_QUERY);

/* Thunks */

export const uploadManualProductPhoto = data => async dispatch => {
  const photos = await dispatch(
    InventoryService.products.uploadImage({ data }),
  );
  return photos;
};

export const notifyWhenAvailable = (body, id) => async dispatch => {
  const notify = await dispatch(
    InventoryService.products.notifyWhenAvailable(body, { params: { id } }),
  );
  return notify;
};

export const createProduct = body => async dispatch => {
  const product = await dispatch(InventoryService.products.post(body));
  return product;
};

export const pageViewed = id => async dispatch => {
  const view = await dispatch(
    InventoryService.products.productTouched(null, { params: { id } }),
  );
  return view;
};

export const productViewCount = id => async dispatch => {
  const views = await dispatch(InventoryService.products.get({ id }));
  return views;
};

// MAIN PRODUCTS
export const indexFilteredProducts = (...args) => async dispatch => {
  const products = await dispatch(InventoryService.products.filter(...args));
  return products.results;
};

export const indexFilteredProductsRaw = (...args) => async dispatch => {
  const products = await dispatch(InventoryService.products.filter(...args));
  return products;
};

export const refreshMainProductsTask = {
  reset: resetMainProducts,
  request: indexFilteredProducts,
  receive: receivedMainProducts,
};

export const refreshMainProducts = createRefreshAction(refreshMainProductsTask);

export const createMainProductsPaginator = paginatorBuilder({
  ...refreshMainProductsTask,
  request: indexFilteredProductsRaw,
});

// BRAND

export const refreshBrandProductsTask = {
  reset: resetBrandProducts,
  request: indexFilteredProducts,
  receive: receivedBrandProducts,
};

export const refreshBrandProducts = createRefreshAction(
  refreshBrandProductsTask,
);

export const createBrandsProductPaginator = paginatorBuilder({
  ...refreshBrandProductsTask,
  request: indexFilteredProductsRaw,
});

// CATEGORY

export const refreshCategoryProductsTask = {
  reset: resetCategoryProducts,
  request: indexFilteredProducts,
  receive: receivedCategoryProducts,
};

export const refreshCategoryProducts = createRefreshAction(
  refreshCategoryProductsTask,
);

export const createCategoryProductPaginator = paginatorBuilder({
  ...refreshCategoryProductsTask,
  request: indexFilteredProductsRaw,
});

// POPULAR

export const refreshPopularProductsTask = {
  reset: resetPopularProducts,
  request: indexFilteredProducts,
  receive: receivedPopularProducts,
};

export const refreshPopularProducts = createRefreshAction(
  refreshPopularProductsTask,
);

export const createPopularProductsPaginator = paginatorBuilder({
  ...refreshPopularProductsTask,
  request: indexFilteredProductsRaw,
});

// RECENT

export const refreshRecentProductsTask = {
  reset: resetRecentProducts,
  request: indexFilteredProducts,
  receive: receivedRecentProducts,
};

export const refreshRecentProducts = createRefreshAction(
  refreshRecentProductsTask,
);

export const createRecentProductsPaginator = paginatorBuilder({
  ...refreshRecentProductsTask,
  request: indexFilteredProductsRaw,
});

// CURATED

export const indexCuratedProducts = (...args) => async dispatch => {
  const products = await dispatch(InventoryService.products.index(...args));
  return products.results;
};

export const refreshCuratedProductsTask = {
  reset: resetCuratedProducts,
  request: indexFilteredProducts,
  receive: receivedCuratedProducts,
};

export const refreshCuratedProducts = createRefreshAction(
  refreshCuratedProductsTask,
);

export const createCuratedProductsPaginator = paginatorBuilder({
  ...refreshCuratedProductsTask,
  request: indexFilteredProductsRaw,
});

// SEARCH
export const indexSearchedProducts = searchText => async dispatch => {
  const products = await dispatch(
    InventoryService.products.search({ searchText }),
  );
  return products.results;
};

export const indexSearchedProductsRaw = params => async dispatch => {
  const products = await dispatch(InventoryService.products.search(params));
  return products;
};

export const refreshSearchedProductsTask = {
  reset: resetSearchProducts,
  request: indexSearchedProducts,
  receive: receivedSearchProducts,
};

export const refreshSearchedProducts = createRefreshAction(
  refreshSearchedProductsTask,
);

export const createSearchedProductsPaginator = paginatorBuilder({
  ...refreshSearchedProductsTask,
  request: indexSearchedProductsRaw,
});

// Specialized Product Endpoints
export const getTopTrending = (limit, offset) => async dispatch => {
  const trendingProducts = await dispatch(
    InventoryService.products.getTopTrending({
      limit,
      offset,
      availability: 'all',
    }),
  );

  await dispatch({
    type: RECEIVED_TRENDING_PRODUCTS,
    payload: trendingProducts,
  });
  return trendingProducts;
};

export const getHighestOffersOnProducts = () => async dispatch => {
  const highestOffers = await dispatch(
    InventoryService.products.getHighestOffers(),
  );

  await dispatch({
    type: RECEIVED_HIGHEST_OFFERS,
    payload: highestOffers,
  });
  return highestOffers;
};

// NEW PRODUCTS
export const getNewestProducts = params => async dispatch => {
  const newProducts = await dispatch(
    InventoryService.products.getNewestProducts(params),
  );
  return newProducts;
};

export const refreshNewProductsTask = {
  reset: resetNewProducts,
  request: getNewestProducts,
  receive: receivedNewProducts,
};

export const refreshNewProductsReleases = () => async dispatch => {
  const params = { offset: 0, limit: 20, availability: 'all' };
  const payload = await dispatch(
    InventoryService.products.getNewestProducts(params),
  );
  await dispatch({
    type: RECEIVED_PRODUCTS.NEW_RELEASES,
    payload,
  });
  return payload;
};

export const createNewProductsPaginator = newPaginatorBuilder({
  ...refreshNewProductsTask,
});

// PRODUCT LISTINGS
export const getCheapestListings = id => async dispatch => {
  const products = await dispatch(
    InventoryService.products.getCheapestListings({ id }),
  );
  return products;
};

// FAVORITES

export const indexProductsByIds = ids => async dispatch => {
  const products = await dispatch(
    InventoryService.products.getProductsById({ ids }),
  );
  return products.results;
};

export const indexProductsByIdsRaw = params => async dispatch => {
  const products = await dispatch(
    InventoryService.products.getProductsById(params),
  );
  return products;
};

export const refreshFavoritedProductsTask = {
  reset: resetFavoritedProducts,
  request: indexProductsByIds,
  receive: receivedFavoritedProducts,
};

export const removeFavorited = id => ({
  type: REMOVE_FAVORITED,
  payload: id,
});

export const refreshFavoritedProducts = createRefreshAction(
  refreshFavoritedProductsTask,
);

export const createFavoritedProductsPaginator = paginatorBuilder({
  ...refreshFavoritedProductsTask,
  request: indexProductsByIdsRaw,
});
