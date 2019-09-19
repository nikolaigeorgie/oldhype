import { InventoryService } from 'hypremium-sdk';

export const RECEIVE_USER_FAVORITES = 'RECEIVE_USER_FAVORITES';
export const REMOVE_USER_FAVORITE = 'REMOVE_USER_FAVORITE';

export const removeUserFavorite = id => ({
  type: REMOVE_USER_FAVORITE,
  payload: id,
});

export const fetchUserFavorites = params => async dispatch => {
  try {
    const response = await dispatch(
      InventoryService.products.getProductsById(params),
    );
    const favoritesObject = response.results.reduce(
      (acc, curr) => ({
        ...acc,
        [curr.id]: curr,
      }),
      {},
    );
    dispatch({
      type: RECEIVE_USER_FAVORITES,
      payload: {
        favorites: favoritesObject,
        count: response.count,
      },
    });
    return response;
  } catch (err) {
    console.log(err);
    return err;
  }
};
