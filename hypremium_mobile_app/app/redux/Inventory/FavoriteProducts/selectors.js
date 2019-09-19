import { createSelector } from 'reselect';

export const favoriteProductsSelector = state =>
  state.inventory.favoriteProducts.favorites;

export const totalFavoritesCount = state =>
  state.inventory.favoriteProducts.count;

export const transformFavoritesToArray = createSelector(
  favoriteProductsSelector,
  favorites =>
    Object.keys(favorites)
      .map(key => favorites[key])
      .sort((a, b) => a.name.localeCompare(b.name)),
);
