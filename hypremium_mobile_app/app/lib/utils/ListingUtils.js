import { Navigation } from 'react-native-navigation';
import Colors from '../../themes/Colors';
import { processListingPhotos } from './NewListings/ImageProcessing';
import { store } from '../../navigation/NavigationRouter';
import {
  updateListingState,
  createListing,
  nextCheapestListing,
} from '../../redux/Inventory/Listings/actions';
import { roundToFixed } from './NumberFormatter';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import { getSellerFeeDecimal } from './SellerUtils';

export const feesForOutboundShipping = () =>
  store.getState().static.snippets.fees.hyprSellerShippingFlatFee / 100;

export const buyerShippingFee = () => {
  const {
    hyprBuyerShippingFlatFee,
    stripePercentFee,
  } = store.getState().static.snippets.fees;
  return parseFloat(
    roundToFixed(hyprBuyerShippingFlatFee / (1 - stripePercentFee) / 100),
  );
};

export const sellerShippingFee = () => {
  const { hyprSellerShippingFlatFee } = store.getState().static.snippets.fees;
  return roundToFixed(hyprSellerShippingFlatFee / 100);
};

export const getStripeFlatFee = () => {
  const { stripeFlatFee } = store.getState().static.snippets.fees;
  return roundToFixed(stripeFlatFee / 100);
};

export const getStripePercentFee = () => {
  const { stripePercentFee } = store.getState().static.snippets.fees;
  return roundToFixed(stripePercentFee * 100);
};

export const feesForListing = price => {
  const {
    stripePercentFee,
    stripeFlatFee,
  } = store.getState().static.snippets.fees;

  const sellerPoints = store.getState().user.sellerProfile.points;
  const sellerTierFee = getSellerFeeDecimal(
    sellerPoints,
    store.getState().static.snippets.fees,
  );

  const flatFee = stripeFlatFee / 100;
  const fees = sellerTierFee * price;
  const shippingReceived = feesForOutboundShipping(); // dollars
  const stripeFees = price * stripePercentFee + flatFee;
  const answer = fees + shippingReceived + stripeFees;
  return roundToFixed(answer);
};

export const serviceCharge = price => {
  const sellerPoints = store.getState().user.sellerProfile.points;
  const sellerTierFee = getSellerFeeDecimal(
    sellerPoints,
    store.getState().static.snippets.fees,
  );

  return sellerTierFee * +price;
};

export const feesForListingWithoutShipping = arg => {
  const price = typeof arg === 'string' ? +arg : arg;
  const {
    stripeFlatFee,
    stripePercentFee,
  } = store.getState().static.snippets.fees;

  const sellerPoints = store.getState().user.sellerProfile.points;
  const sellerTierFee = getSellerFeeDecimal(
    sellerPoints,
    store.getState().static.snippets.fees,
  );

  const flatFee = stripeFlatFee / 100;
  const fees = sellerTierFee * price;
  const stripeFees = price * stripePercentFee + flatFee;
  return roundToFixed(fees + stripeFees);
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

export const hasShippedListing = state => {
  switch (state) {
    case 'shipped_to_warehouse':
      return true;
    case 'authenticated':
      return true;
    case 'warehouse_rejected':
      return true;
    case 'shipped_to_customer':
      return true;
    case 'shipped_to_seller':
      return true;
    case 'received_by_customer':
      return true;
    case 'received_by_seller':
      return true;
    default:
      return false;
  }
};

export const hasAuthenticatedListing = state => {
  switch (state) {
    case 'authenticated':
      return true;
    case 'shipped_to_customer':
      return true;
    case 'received_by_customer':
      return true;
    case 'shipped_to_seller':
      return true;
    case 'warehouse_rejected':
      return true;
    default:
      return false;
  }
};

export const hasBeenReceivedListing = state => {
  switch (state) {
    case 'received_by_customer':
      return true;
    case 'received_by_seller':
    default:
      return false;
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
  isManual,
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
    is_new: true,
    seller_address_id: sellerAddressId,
  };

  let listing = await dispatch(createListing(listingObject));
  if (isNew && !isManual) {
    listing = await dispatch(updateListingState(listing.id, 'list'));
  }

  return listing;
};

export const fetchNextCheapestListing = async (id, size, dispatch) => {
  const listing = await dispatch(nextCheapestListing({ product_id: id, size }));
  return listing;
};

export const navigateToProperListingPage = (entity, componentId) => {
  switch (entity.state) {
    case 'listed':
      return Navigation.push(componentId, {
        component: {
          name: Routes.NewListingDetails,
          passProps: {
            data: entity,
            order_number: entity.order_number,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    default:
      return Navigation.push(componentId, {
        component: {
          name: Routes.ListingSoldDetailsScreen,
          passProps: {
            data: entity,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
  }
};

// LISTING STATES
export const LIVE_STATES = 'pending+listed+pending_product+held+vacation';
export const SOLD_STATES =
  'sold+confirmed+time_out_expired+time_out_ownership+time_out_shipment+app_rejected';
export const COMPLETED_STATES =
  'received_by_seller+received_by_customer+declined_shipment+declined_ownership+shipped_to_customer+shipped_to_warehouse+warehouse_rejected+shipped_to_seller+authenticated';
export const ALL_LISTINGS_STATES = `${LIVE_STATES}+${SOLD_STATES}+${COMPLETED_STATES}`;
