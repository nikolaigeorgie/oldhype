import Colors from '../../themes/Colors';
import { processListingPhotos } from './NewListings/ImageProcessing';
import {
  updateListingState,
  createListing,
} from '../../redux/Inventory/Listings/actions';

export const feesForListing = price => {
  const fees = 0.08 * price;
  const shippingReceived = 5; // dollars
  const stripeFees = price * 0.029 + 2.3;

  return fees + shippingReceived + stripeFees;
};

export const humanizeSize = size => {
  if (size.toLowerCase().includes('size')) {
    return size;
  }

  return `Size ${size}`;
};

export const listingStateTitle = state => {
  switch (state) {
    case 'app_rejected':
      return 'REJECTED';
    case 'pending_product':
      return 'PENDING';
    case 'pending':
      return 'PENDING';
    case 'listed':
      return 'LIVE';
    case 'held':
      return 'LIVE';
    case 'sold':
      return 'CONFIRM SHIPMENT';
    case 'shipped_to_warehouse':
      return 'SHIPPED TO HYPREMIUM.';
    case 'authenticated':
      return 'AUTHENTICATED';
    case 'warehouse_rejected':
      return 'REJECTED';
    case 'shipped_to_customer':
      return 'SHIPPED TO CUSTOMER';
    case 'shipped_to_seller':
      return 'REJECTED';
    case 'received_by_customer':
      return 'RECEIVED';
    case 'received_by_seller':
      return 'REJECTED';
    case 'time_out_expired':
      return 'EXPIRED';
    case 'time_out_ownership':
      return 'TIMED OUT';
    case 'time_out_shipment':
      return 'FAILED TO SHIP';
    case 'declined_shipment':
      return 'DECLINED';
    case 'declined_ownership':
      return 'DECLINED';
    default:
      return '';
  }
};

export const listingStateColor = state => {
  switch (state) {
    case 'app_rejected':
      return Colors.brightRed;
    case 'pending_product':
      return '#888';
    case 'pending':
      return '#888';
    case 'listed':
      return Colors.green;
    case 'held':
      return Colors.green;
    case 'sold':
      return Colors.brightRed;
    case 'shipped_to_warehouse':
      return Colors.green;
    case 'authenticated':
      return Colors.green;
    case 'warehouse_rejected':
      return Colors.brightRed;
    case 'shipped_to_customer':
      return Colors.green;
    case 'shipped_to_seller':
      return Colors.brightRed;
    case 'received_by_customer':
      return Colors.green;
    case 'received_by_seller':
      return Colors.brightRed;
    case 'time_out_expired':
      return Colors.brightRed;
    case 'time_out_ownership':
      return Colors.brightRed;
    case 'time_out_shipment':
      return Colors.brightRed;
    case 'declined_shipment':
      return Colors.brightRed;
    case 'declined_ownership':
      return Colors.brightRed;
    default:
      return '';
  }
};

export const postListing = async (
  uuid,
  sellerId,
  dispatch,
  product,
  newListing,
  userPhotos,
  sellerAddressId,
) => {
  const RADIX = 10;
  const { id } = product;
  const { isNew, defectsArray, packaging, size, price, tags } = newListing;
  const photos = isNew ? [] : await processListingPhotos(userPhotos, dispatch);

  const listingObject = {
    seller_profile_id: sellerId,
    product_id: id,
    asking_price: parseInt(price, RADIX),
    size,
    photos,
    tags,
    user_id: uuid,
    defects: defectsArray,
    packaging,
    isNew,
    seller_address_id: sellerAddressId,
  };

  let listing = await dispatch(createListing(listingObject));

  if (isNew) {
    listing = await dispatch(updateListingState(listing.id, 'list'));
  }

  return listing;
};
