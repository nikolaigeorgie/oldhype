import { InventoryService } from 'hypremium-sdk';
import { createAction } from '../../../lib/ReduxUtils/index';
import {
  createRefreshAction,
  paginatorBuilder,
} from '../../../lib/ReduxUtils/api-utils';

/* Actions */

export const RECEIVED_OFFERS = {
  MAIN: 'HP.INVENTORY.OFFERS.MAIN.RECEIVED_DATA',
  SELLER: 'HP.INVENTORY.OFFERS.SELLER.RECEIVED_DATA',
  BUYER: 'HP.INVENTORY.OFFERS.BUYER.RECEIVED_DATA',
};

export const RESET_OFFERS = {
  MAIN: 'HP.INVENTORY.OFFERS.MAIN.RESET_DATA',
  SELLER: 'HP.INVENTORY.OFFERS.SELLER.RESET_DATA',
  BUYER: 'HP.INVENTORY.OFFERS.BUYER.RESET_DATA',
};

/* Action Creators */
export const resetOffers = createAction(RESET_OFFERS.MAIN);
export const receivedOffers = createAction(RECEIVED_OFFERS.MAIN);

/* Thunks */
export const deleteOffer = (id, offers) => async dispatch => {
  await dispatch(InventoryService.offers.delete({ id }));
  const updatedOffers = offers.filter(item => item.id !== id);
  return dispatch({ type: RECEIVED_OFFERS.BUYER, payload: updatedOffers });
};

export const indexOffers = () => async dispatch => {
  const offers = await dispatch(InventoryService.offers.index());
  return offers;
};

export const createNewOffer = body => async dispatch => {
  const offer = await dispatch(InventoryService.offers.post(body));
  return offer;
};

export const handleAcceptOfferWithNoListing = (
  sellerProfileID,
  offerID,
  packaging,
  defaultAddress,
  uuid,
) => async dispatch => {
  const acceptedOffer = await dispatch(
    InventoryService.offers.acceptOfferWithNoListing(
      {
        packaging,
        seller_profile_id: sellerProfileID,
        seller_address_id: defaultAddress,
        user_id: uuid,
      },
      { params: { id: offerID } },
    ),
  );

  return acceptedOffer;
};

export const handleAcceptOfferWithListing = (
  offerID,
  listingID,
) => async dispatch => {
  const acceptedOffer = await dispatch(
    InventoryService.offers.acceptOfferWithListing(null, {
      params: { id: offerID, lid: listingID },
    }),
  );

  return acceptedOffer;
};

// SELLER OFFERS
export const resetSellerOffers = createAction(RESET_OFFERS.SELLER);
export const receivedSellerOffers = createAction(RECEIVED_OFFERS.SELLER);

export const listOffersForSeller = id => async dispatch => {
  const payload = await dispatch(
    InventoryService.offers.listHighestOffers({ id }),
  );
  return payload.results;
};

export const listOffersForSellerRaw = params => async dispatch => {
  const payload = await dispatch(
    InventoryService.offers.listHighestOffers(params),
  );
  return payload;
};

export const hideOfferFromSeller = (uid, id) => async dispatch => {
  const hiddenOffer = await dispatch(
    InventoryService.offers.hideOfferForUser(null, { params: { uid, id } }),
  );

  return hiddenOffer;
};

export const refreshListOffersForSellerTask = {
  reset: resetSellerOffers,
  request: listOffersForSeller,
  receive: receivedSellerOffers,
};

export const refreshListOffersForSeller = createRefreshAction(
  refreshListOffersForSellerTask,
);

export const createListOffersForSellerPaginator = paginatorBuilder({
  ...refreshListOffersForSellerTask,
  request: listOffersForSellerRaw,
});

export const getHighestOffer = (id, size) => async dispatch => {
  const highestOffer = await dispatch(
    InventoryService.offers.getHighestOffer({ id, size }),
  );
  return highestOffer;
};

export const refreshOffers = createRefreshAction({
  reset: resetOffers,
  request: indexOffers,
  receive: receivedOffers,
});

/*
 * Lists all offers for a particular product/size, and seller ID
 */
export const listHighestOffersByProduct = (
  uid,
  pid,
  size,
  offset = 0,
  limit = 20,
) => async dispatch => {
  const offersForProduct = await dispatch(
    InventoryService.offers.listOffersByProduct({
      uid,
      pid,
      size,
      offset,
      limit,
    }),
  );
  return offersForProduct;
};

// BUYER OFFERS
export const resetBuyerOffers = createAction(RESET_OFFERS.BUYER);
export const receivedBuyerOffers = createAction(RECEIVED_OFFERS.BUYER);

export const listOffersForBuyer = id => async dispatch => {
  const offers = await dispatch(
    InventoryService.offers.getOffersByBuyer({ id }),
  );
  return offers.results;
};

export const listOffersForBuyerRaw = params => async dispatch => {
  const offers = await dispatch(
    InventoryService.offers.getOffersByBuyer(params),
  );
  return offers;
};

export const refreshBuyerOffersTask = {
  reset: resetBuyerOffers,
  request: listOffersForBuyer,
  receive: receivedBuyerOffers,
};

export const refreshBuyerOffers = createRefreshAction(refreshBuyerOffersTask);

export const createBuyerOffersPaginator = paginatorBuilder({
  ...refreshBuyerOffersTask,
  request: listOffersForBuyerRaw,
});
