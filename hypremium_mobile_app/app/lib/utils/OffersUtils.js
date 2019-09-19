import { UserService } from 'hypremium-sdk';

export const acceptOfferWithListingHelper = async (
  offerID,
  listingID,
  sellerProfileID,
  dispatch,
) => {
  const object = await dispatch(
    UserService.users.chargeCard({
      offer_id: offerID,
      listing_id: listingID,
      seller_profile_id: sellerProfileID,
    }),
  );
  return object.listing;
};

export const acceptOfferWithNoListingHelper = async (
  offerId,
  sellerProfileId,
  uuid,
  packaging,
  sellerAddressId,
  dispatch,
) => {
  const object = await dispatch(
    UserService.users.chargeCard({
      seller_profile_id: sellerProfileId,
      offer_id: offerId,
      listing: {
        packaging,
        seller_profile_id: sellerProfileId,
        seller_address_id: sellerAddressId,
        user_id: uuid,
      },
    }),
  );

  return object.listing;
};
