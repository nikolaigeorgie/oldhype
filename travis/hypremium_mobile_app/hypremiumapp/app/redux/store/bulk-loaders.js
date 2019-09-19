/* Testing file for various api calls */
import { refreshBrandsTask } from '../../redux/Inventory/Brands/actions';
import { refreshCategoriesTask } from '../../redux/Inventory/Categories/actions';
import {
  refreshMainProducts,
  refreshPopularProducts,
  refreshRecentProducts,
  getTopTrending,
  getHighestOffersOnProducts,
  getNewestProducts,
} from '../Inventory/Products/actions';
import { refreshSubcategoriesTask } from '../../redux/Inventory/Subcategories/actions';
import { createBulkRefreshAction } from '../../lib/ReduxUtils';
import { refreshCreditCards, refreshNotifications } from '../User/Data/actions';
import { refreshAddresses } from '../Shipping/Addresses/actions';
import { fetchDeals } from '../Analytics/Deals/actions';
import { fetchFeatures } from '../Inventory/Features/actions';
import { fetchReleases } from '../Inventory/Releases/actions';
import { refreshSizesTask } from '../Static/Snippets/actions';

export function loadCoreData() {
  return async dispatch =>
    dispatch(
      createBulkRefreshAction([
        refreshBrandsTask,
        refreshCategoriesTask,
        refreshSubcategoriesTask,
        refreshSizesTask,
      ])(),
    );
}

export function fetchUserData(uid) {
  return async dispatch => {
    await Promise.all([
      dispatch(refreshNotifications(uid)),
      dispatch(refreshAddresses(uid)),
      dispatch(refreshCreditCards(uid)),
    ]);
  };
}

export function refreshProducts() {
  const TRENDING_NUMBER_OF_ITEMS = 10;
  const TRENDING_OFFSET = 0;

  return async dispatch => {
    await Promise.all([
      dispatch(refreshMainProducts({ availability: 'all' })),
      dispatch(
        refreshPopularProducts({
          availability: 'all',
        }),
      ),
      dispatch(refreshRecentProducts({})),
      dispatch(getTopTrending(TRENDING_NUMBER_OF_ITEMS, TRENDING_OFFSET)),
      dispatch(getHighestOffersOnProducts()),
      dispatch(getNewestProducts()),
      dispatch(fetchDeals()),
      dispatch(fetchFeatures()),
      dispatch(fetchReleases()),
    ]);
  };
}
