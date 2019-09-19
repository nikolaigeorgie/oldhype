import { InventoryService } from 'hypremium-sdk';

import { createAction } from '../../../lib/ReduxUtils';
import {
  createRefreshAction,
  paginatorBuilder,
  listingsPaginatorBuilder,
} from '../../../lib/ReduxUtils/api-utils';

/* Actions */

export const RECEIVED_LISTINGS = {
  MAIN: 'HP.INVENTORY.LISTINGS.MAIN.RECEIVED_DATA',
  MY_LISTINGS: 'HP.INVENTORY.LISTINGS.MY_LISTINGS.RECEIVED_DATA',
  REQUIRES_ATTENTION_LISTINGS:
    'HP.INVENTORY.LISTINGS.REQUIRES_ATTENTION_LISTINGS.RECEIVED_DATA',
  IN_TRANSIT_LISTINGS:
    'HP.INVENTORY.LISTINGS.IN_TRANSIT_LISTINGS.RECEIVED_DATA',
  COMPLETED_LISTINGS: 'HP.INVENTORY.LISTINGS.COMPLETED_LISTINGS.RECEIVED_DATA',
  PENDING: 'HP.INVENTORY.LISTINGS.PENDING.RECEIVED_DATA',
  PENDING_PRODUCT: 'HP.INVENTORY.LISTINGS.PENDING_PRODUCT.RECEIVED_DATA',
  DEACTIVATED: 'HP.INVENTORY.LISTINGS.DEACTIVATED.RECEIVED_DATA',
  LISTED: 'HP.INVENTORY.LISTINGS.LISTED.RECEIVED_DATA',
  SOLD: 'HP.INVENTORY.LISTINGS.SOLD.RECEIVED_DATA',
  CONFIRMED: 'HP.INVENTORY.LISTINGS.CONFIRMED.RECEIVED_DATA',
  SENT_TO_WAREHOUSE: 'HP.INVENTORY.LISTINGS.SENT_TO_WAREHOUSE.RECEIVED_DATA',
  AUTHENTICATED: 'HP.INVENTORY.LISTINGS.AUTHENTICATED.RECEIVED_DATA',
  APP_REJECTED: 'HP.INVENTORY.LISTINGS.APP_REJECTED.RECEIVED_DATA',
  WAREHOUSE_REJECTED: 'HP.INVENTORY.LISTINGS.WAREHOUSE_REJECTED.RECEIVED_DATA',
  TIMED_OUT: 'HP.INVENTORY.LISTINGS.TIMED_OUT.RECEIVED_DATA',
  SHIPPED_TO_SELLER: 'HP.INVENTORY.LISTINGS.SHIPPED_TO_SELLER.RECEIVED_DATA',
  SHIPPED_TO_CUSTOMER:
    'HP.INVENTORY.LISTINGS.SHIPPED_TO_CUSTOMER.RECEIVED_DATA',
  RECEIVED: 'HP.INVENTORY.LISTINGS.RECEIVED.RECEIVED_DATA',
};
export const RESET_LISTINGS = {
  MAIN: 'HP.INVENTORY.LISTINGS.MAIN.RESET_DATA',
  MY_LISTINGS: 'HP.INVENTORY.LISTINGS.MY_LISTINGS.RESET_DATA',
  REQUIRES_ATTENTION_LISTINGS:
    'HP.INVENTORY.LISTINGS.REQUIRES_ATTENTION_LISTINGS.RESET_DATA',
  IN_TRANSIT_LISTINGS: 'HP.INVENTORY.LISTINGS.IN_TRANSIT_LISTINGS.RESET_DATA',
  COMPLETED_LISTINGS: 'HP.INVENTORY.LISTINGS.COMPLETED_LISTINGS.RESET_DATA',
  ALL: 'HP.INVENTORY.LISTINGS.ALL.RESET_DATA',
  PENDING: 'HP.INVENTORY.LISTINGS.PENDING.RESET_DATA',
  PENDING_PRODUCT: 'HP.INVENTORY.LISTINGS.PENDING_PRODUCT.RESET_DATA',
  DEACTIVATED: 'HP.INVENTORY.LISTINGS.DEACTIVATED.RESET_DATA',
  LISTED: 'HP.INVENTORY.LISTINGS.LISTED.RESET_DATA',
  SOLD: 'HP.INVENTORY.LISTINGS.SOLD.RESET_DATA',
  CONFIRMED: 'HP.INVENTORY.LISTINGS.CONFIRMED.RESET_DATA',
  SENT_TO_WAREHOUSE: 'HP.INVENTORY.LISTINGS.SENT_TO_WAREHOUSE.RESET_DATA',
  AUTHENTICATED: 'HP.INVENTORY.LISTINGS.AUTHENTICATED.RESET_DATA',
  APP_REJECTED: 'HP.INVENTORY.LISTINGS.APP_REJECTED.RESET_DATA',
  WAREHOUSE_REJECTED: 'HP.INVENTORY.LISTINGS.WAREHOUSE_REJECTED.RESET_DATA',
  TIMED_OUT: 'HP.INVENTORY.LISTINGS.TIMED_OUT.RESET_DATA',
  SHIPPED_TO_SELLER: 'HP.INVENTORY.LISTINGS.SHIPPED_TO_SELLER.RESET_DATA',
  SHIPPED_TO_CUSTOMER: 'HP.INVENTORY.LISTINGS.SHIPPED_TO_CUSTOMER.RESET_DATA',
  RECEIVED: 'HP.INVENTORY.LISTINGS.RECEIVED.RESET_DATA',
  UPDATE_SELLER_PROFILE: 'HP.INVENTORY.LISTINGS.UPDATE_SELLER_PROFILE',
  UPDATE_LISTINGS_SORT: 'HP.INVENTORY.LISTINGS.UPDATE_LISTINGS_SORT',
};

export const ADD_TO_IN_TRANSIT = 'ADD_TO_IN_TRANSIT';
export const PURCHASE_LISTING = 'HP.INVENTORY.LISTINGS.PURCHASE_LISTINGS';
export const RECEIVE_EDITED_LISTING = 'HP.LISTINGS.RECEIVE_EDITED_LISTING';
// list states
const SHIPPED_TO_WAREHOUSE = 'shipped_to_warehouse';
const DEACTIVATED = 'deactivated+pending_product_draft';
/* THUNKS */

export const getListingsBySellerAndState = (id, states) => async dispatch => {
  const listings = await dispatch(
    InventoryService.listings.getByStateAndSort({ id, states }),
  );
  return listings.results;
};

export const getListingsBySellerAndStateRaw = params => async dispatch => {
  const listings = await dispatch(
    InventoryService.listings.getByStateAndSort(params),
  );
  return listings;
};

export const createListing = body => async dispatch => {
  const listing = await dispatch(InventoryService.listings.post(body));
  return listing;
};

export const purchaseListing = (body, id) => async dispatch => {
  const purchasedListing = await dispatch(
    InventoryService.listings.purchaseListing(body, { params: { id } }),
  );

  await dispatch({
    type: PURCHASE_LISTING,
    payload: purchasedListing,
  });

  return purchasedListing;
};

export const uploadListingPhoto = data => async dispatch => {
  const photo = await dispatch(InventoryService.listings.uploadImage({ data }));
  return photo;
};

export const updateSellerListingsAddress = (
  sellerAddressId,
  sellerProfileId,
) => async dispatch => {
  const defaultAddress = await dispatch(
    InventoryService.listings.updateAddresses({
      seller_address_id: sellerAddressId,
      seller_profile_id: sellerProfileId,
    }),
  );
  return defaultAddress;
};

export const updateListing = body => async dispatch => {
  const listing = await dispatch(InventoryService.listings.put(body));
  return listing;
};

export const updateListingsSort = sortParams => dispatch => {
  dispatch({
    type: RESET_LISTINGS.UPDATE_LISTINGS_SORT,
    payload: sortParams,
  });
};

export const listingStateUpdate = (id, event) => async dispatch => {
  const transition = await dispatch(
    InventoryService.listings.transition({ id, event }),
  );
  return transition;
};

export const indexMainListings = () => async dispatch => {
  const listings = await dispatch(InventoryService.listings.index());
  return listings;
};

export const deleteListing = id => async dispatch => {
  const listing = await dispatch(InventoryService.listings.delete({ id }));
  return listing;
};

export const getAllListings = id => async dispatch => {
  const listings = await dispatch(
    InventoryService.listings.getListingsBySeller({ id }),
  );
  return listings;
};

const moveToInTransit = listing => ({
  type: ADD_TO_IN_TRANSIT,
  payload: listing,
});

export const removeFromSellerProfile = listing => async (
  dispatch,
  getState,
) => {
  const { sellerProfile } = getState().inventory.listings;

  Object.keys(sellerProfile).forEach(key => {
    if (
      sellerProfile[key].data.results.some(
        currentListing => currentListing.id === listing.id,
      )
    ) {
      const updatedListings = {
        [key]: {
          ...sellerProfile[key],
          data: {
            ...sellerProfile[key].data,
            results: sellerProfile[key].data.results.filter(
              el => el.id !== listing.id,
            ),
          },
        },
      };
      dispatch({
        type: RESET_LISTINGS.UPDATE_SELLER_PROFILE,
        payload: updatedListings,
      });
    }
  });
};

export const updateListingState = (
  listingId,
  stateChange,
) => async dispatch => {
  const listing = await dispatch(
    InventoryService.listings.updateState({
      id: listingId,
      state_action: stateChange,
    }),
  );
  const { state } = listing;

  switch (state) {
    case SHIPPED_TO_WAREHOUSE:
      dispatch(moveToInTransit(listing));
      break;
    case DEACTIVATED:
      dispatch(removeFromSellerProfile(listing));
      break;
    default:
  }
  return listing;
};

// MAIN
export const resetMainListings = createAction(RESET_LISTINGS.MAIN);
export const receivedMainListings = createAction(RECEIVED_LISTINGS.MAIN);

export const refreshMainListings = createRefreshAction({
  reset: resetMainListings,
  request: indexMainListings,
  receive: receivedMainListings,
});

// SELLER MY LISTINGS
export const resetMyListings = createAction(RESET_LISTINGS.MY_LISTINGS);
export const receivedMyListings = createAction(RECEIVED_LISTINGS.MY_LISTINGS);

export const refreshMyListingsTask = {
  reset: resetMyListings,
  request: getListingsBySellerAndState,
  receive: receivedMyListings,
};

export const refreshMyListings = createRefreshAction(refreshMyListingsTask);

export const createMyListingsPaginator = listingsPaginatorBuilder({
  ...refreshMyListingsTask,
  request: getListingsBySellerAndStateRaw,
});

// SELLER PRODUCT LISTINGS
export const resetRequiresAttentionListings = createAction(
  RESET_LISTINGS.REQUIRES_ATTENTION_LISTINGS,
);
export const receivedRequiresAttentionListings = createAction(
  RECEIVED_LISTINGS.REQUIRES_ATTENTION_LISTINGS,
);

export const refreshRequiresAttentionListingsTask = {
  reset: resetRequiresAttentionListings,
  request: getListingsBySellerAndState,
  receive: receivedRequiresAttentionListings,
};

export const refreshRequiresAttentionListings = createRefreshAction(
  refreshRequiresAttentionListingsTask,
);

export const createRequiresAttentionListingsPaginator = listingsPaginatorBuilder(
  {
    ...refreshRequiresAttentionListingsTask,
    request: getListingsBySellerAndStateRaw,
  },
);

// SELLER IN TRANSIT LISTINGS
export const resetInTransitListings = createAction(
  RESET_LISTINGS.IN_TRANSIT_LISTINGS,
);
export const receivedInTransitListings = createAction(
  RECEIVED_LISTINGS.IN_TRANSIT_LISTINGS,
);

export const refreshInTransitListingsTask = {
  reset: resetInTransitListings,
  request: getListingsBySellerAndState,
  receive: receivedInTransitListings,
};

export const refreshInTransitListings = createRefreshAction(
  refreshInTransitListingsTask,
);

export const createInTransitListingsPaginator = paginatorBuilder({
  ...refreshInTransitListingsTask,
  request: getListingsBySellerAndStateRaw,
});

// SELLER COMPLETED LISTINGS
export const resetCompletedListings = createAction(
  RESET_LISTINGS.COMPLETED_LISTINGS,
);
export const receivedCompletedListings = createAction(
  RECEIVED_LISTINGS.COMPLETED_LISTINGS,
);

export const refreshCompletedListingsTask = {
  reset: resetCompletedListings,
  request: getListingsBySellerAndState,
  receive: receivedCompletedListings,
};

export const refreshCompletedListings = createRefreshAction(
  refreshCompletedListingsTask,
);

export const createCompletedListingsPaginator = listingsPaginatorBuilder({
  ...refreshCompletedListingsTask,
  request: getListingsBySellerAndStateRaw,
});

// ALL
export const resetAllListings = createAction(RESET_LISTINGS.ALL);
export const receivedAllListings = createAction(RECEIVED_LISTINGS.ALL);

export const refreshAllListings = createRefreshAction({
  reset: resetAllListings,
  request: getAllListings,
  receive: receivedAllListings,
});

// PENDING
export const resetPendingListings = createAction(RESET_LISTINGS.PENDING);
export const receivedPendingListings = createAction(RECEIVED_LISTINGS.PENDING);

export const refreshPendingListings = createRefreshAction({
  reset: resetPendingListings,
  request: getListingsBySellerAndState,
  receive: receivedPendingListings,
});

// PENDING_PRODUCTS
export const resetPendingProductListings = createAction(
  RESET_LISTINGS.PENDING_PRODUCT,
);
export const receivedPendingProductListings = createAction(
  RECEIVED_LISTINGS.PENDING_PRODUCT,
);

export const refreshPendingProductListings = createRefreshAction({
  reset: resetPendingProductListings,
  request: getListingsBySellerAndState,
  receive: receivedPendingProductListings,
});

// DEACTIVATED
export const resetDeactivatedListing = createAction(RESET_LISTINGS.DEACTIVATED);
export const receivedDeactivatedListing = createAction(
  RECEIVED_LISTINGS.DEACTIVATED,
);

export const refreshDeactivatedListings = createRefreshAction({
  reset: resetDeactivatedListing,
  request: getListingsBySellerAndState,
  receive: receivedDeactivatedListing,
});

// LISTED
export const resetListedListing = createAction(RESET_LISTINGS.LISTED);
export const receivedListedListing = createAction(RECEIVED_LISTINGS.LISTED);

export const refreshListedListings = createRefreshAction({
  reset: resetListedListing,
  request: getListingsBySellerAndState,
  receive: receivedListedListing,
});

// SOLD
export const resetSoldListing = createAction(RESET_LISTINGS.SOLD);
export const receivedSoldListing = createAction(RECEIVED_LISTINGS.SOLD);

export const refreshSoldListings = createRefreshAction({
  reset: resetSoldListing,
  request: getListingsBySellerAndState,
  receive: receivedSoldListing,
});

// CONFIRMED
export const resetConfirmedListing = createAction(RESET_LISTINGS.CONFIRMED);
export const receivedConfirmedListing = createAction(
  RECEIVED_LISTINGS.CONFIRMED,
);

export const refreshConfirmedListings = createRefreshAction({
  reset: resetConfirmedListing,
  request: getListingsBySellerAndState,
  receive: receivedConfirmedListing,
});

// SENT_TO_WAREHOUSE
export const resetSentToWarehouseListing = createAction(
  RESET_LISTINGS.SENT_TO_WAREHOUSE,
);
export const receivedSentToWarehouseListing = createAction(
  RECEIVED_LISTINGS.SENT_TO_WAREHOUSE,
);

export const refreshSentToWarehouseListings = createRefreshAction({
  reset: resetSentToWarehouseListing,
  request: getListingsBySellerAndState,
  receive: receivedSentToWarehouseListing,
});

// AUTHENTICATED
export const resetAuthenticatedListing = createAction(
  RESET_LISTINGS.AUTHENTICATED,
);
export const receivedAuthenticatedListing = createAction(
  RECEIVED_LISTINGS.AUTHENTICATED,
);

export const refreshAuthenticatedListings = createRefreshAction({
  reset: resetAuthenticatedListing,
  request: getListingsBySellerAndState,
  receive: receivedAuthenticatedListing,
});

// APP_REJECTED
export const resetAppRejectedListing = createAction(
  RESET_LISTINGS.APP_REJECTED,
);
export const receivedAppRejectedListing = createAction(
  RECEIVED_LISTINGS.APP_REJECTED,
);

export const refreshAppRejectedListings = createRefreshAction({
  reset: resetAppRejectedListing,
  request: getListingsBySellerAndState,
  receive: receivedAppRejectedListing,
});

// WAREHOUSE_REJECTED
export const resetWarehouseRejectedListing = createAction(
  RESET_LISTINGS.WAREHOUSE_REJECTED,
);
export const receivedWarehouseRejectedListing = createAction(
  RECEIVED_LISTINGS.WAREHOUSE_REJECTED,
);

export const refreshWarehouseRejectedListings = createRefreshAction({
  reset: resetWarehouseRejectedListing,
  request: getListingsBySellerAndState,
  receive: receivedWarehouseRejectedListing,
});

// TIMED_OUT
export const resetTimedOutListing = createAction(RESET_LISTINGS.TIMED_OUT);
export const receivedTimedOutListing = createAction(
  RECEIVED_LISTINGS.TIMED_OUT,
);

export const refreshTimedOutListings = createRefreshAction({
  reset: resetTimedOutListing,
  request: getListingsBySellerAndState,
  receive: receivedTimedOutListing,
});

// SHIPPED_TO_SELLER
export const resetShippedToSellerListing = createAction(
  RESET_LISTINGS.SHIPPED_TO_SELLER,
);
export const receivedShippedToSellerListing = createAction(
  RECEIVED_LISTINGS.SHIPPED_TO_SELLER,
);

export const refreshShippedToSellerListings = createRefreshAction({
  reset: resetShippedToSellerListing,
  request: getListingsBySellerAndState,
  receive: receivedShippedToSellerListing,
});

// SHIPPED_TO_CUSTOMER
export const resetShippedToCustomerListing = createAction(
  RESET_LISTINGS.SHIPPED_TO_CUSTOMER,
);
export const receivedShippedToCustomerListing = createAction(
  RECEIVED_LISTINGS.SHIPPED_TO_CUSTOMER,
);

export const refreshShippedToCustomerListings = createRefreshAction({
  reset: resetShippedToCustomerListing,
  request: getListingsBySellerAndState,
  receive: receivedShippedToCustomerListing,
});

// RECEIVED
export const resetReceivedListing = createAction(RESET_LISTINGS.RECEIVED);
export const receivedReceivedListing = createAction(RECEIVED_LISTINGS.RECEIVED);

export const refreshReceivedListings = createRefreshAction({
  reset: resetReceivedListing,
  request: getListingsBySellerAndState,
  receive: receivedReceivedListing,
});

export const indexListingsByIds = ids => async dispatch => {
  const products = await dispatch(
    InventoryService.listings.getListingsById({ ids }),
  );
  return products.results;
};

export const listingsToVacationMode = (body, id) => async dispatch => {
  const updatedListings = await dispatch(
    InventoryService.listings.listingsToVacationMode(body, { params: { id } }),
  );
  return updatedListings;
};

export const nextCheapestListing = body => async dispatch => {
  const listing = await dispatch(
    InventoryService.listings.nextCheapestListing(body),
  );
  return listing;
};

export const receiveEditedListing = listing => ({
  type: RECEIVE_EDITED_LISTING,
  payload: listing,
});

export const editListingPrice = (id, askingPrice) => async dispatch => {
  try {
    const listing = await dispatch(
      InventoryService.listings.put(id, { asking_price: askingPrice }),
    );
    dispatch(receiveEditedListing(listing));
    return listing;
  } catch (error) {
    return error;
  }
};
