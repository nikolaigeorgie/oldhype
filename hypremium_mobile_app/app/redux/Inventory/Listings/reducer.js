/* Actions */
import {
  RECEIVED_LISTINGS,
  RESET_LISTINGS,
  ADD_TO_IN_TRANSIT,
  RECEIVE_EDITED_LISTING,
} from './actions';

/* Initial State */
const initialState = {
  main: { loaded: false, data: [] },
  sellerProfile: {
    sortstring: 'price',
    sortorder: 'desc',
    myListings: { loaded: false, data: { results: [], price_info: {} } },
    requiresAttentionListings: {
      loaded: false,
      data: { results: [], price_info: {} },
    },
    completedListings: { loaded: false, data: { results: [], price_info: {} } },
  },
  all: { loaded: false, data: [] },
  pending: { loaded: false, data: [] },
  pending_product: { loaded: false, data: [] },
  deactivated: { loaded: false, data: [] },
  listed: { loaded: false, data: [] },
  sold: { loaded: false, data: { count: 0, results: [] } },
  confirmed: { loaded: false, data: [] },
  sent_to_warehouse: { loaded: false, data: [] },
  authenticated: { loaded: false, data: [] },
  app_rejected: { loaded: false, data: [] },
  warehouse_rejected: { loaded: false, data: [] },
  timed_out: { loaded: false, data: [] },
  shipped_to_seller: { loaded: false, data: [] },
  shipped_to_customer: { loaded: false, data: [] },
  received: { loaded: false, data: [] },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_IN_TRANSIT:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          requiresAttentionListings: {
            ...state.sellerProfile.requiresAttentionListings,
            loaded: true,
            data: {
              results: state.sellerProfile.requiresAttentionListings.data.results.filter(
                listing => listing.id !== action.payload.id,
              ),
            },
          },
          completedListings: {
            ...state.sellerProfile.completedListings,
            loaded: true,
            data: {
              results: state.sellerProfile.completedListings.data.results.concat(
                action.payload,
              ),
            },
          },
        },
      };
    case RESET_LISTINGS.UPDATE_LISTINGS_SORT:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          ...action.payload,
        },
      };
    case RESET_LISTINGS.UPDATE_SELLER_PROFILE:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          ...action.payload,
        },
      };
    case RECEIVED_LISTINGS.MY_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          myListings: {
            ...state.sellerProfile.myListings,
            loaded: true,
            data: action.payload,
          },
        },
      };
    case RECEIVE_EDITED_LISTING:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          myListings: {
            ...state.sellerProfile.myListings,
            loaded: true,
            data: {
              ...state.sellerProfile.myListings.data,
              results: state.sellerProfile.myListings.data.results.reduce(
                (acc, curr) =>
                  curr.id === action.payload.id
                    ? acc.concat(action.payload)
                    : acc.concat(curr),
                [],
              ),
            },
          },
        },
      };
    case RESET_LISTINGS.MY_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          myListings: {
            ...state.sellerProfile.myListings,
            loaded: true,
            data: { results: [], price_info: {} },
          },
        },
      };
    case RECEIVED_LISTINGS.REQUIRES_ATTENTION_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          requiresAttentionListings: {
            ...state.sellerProfile.requiresAttentionListings,
            loaded: true,
            data: action.payload,
          },
        },
      };
    case RESET_LISTINGS.REQUIRES_ATTENTION_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          requiresAttentionListings: {
            ...state.sellerProfile.requiresAttentionListings,
            loaded: true,
            data: { results: [], price_info: {} },
          },
        },
      };
    case RECEIVED_LISTINGS.COMPLETED_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          completedListings: {
            ...state.sellerProfile.completedListings,
            loaded: true,
            data: action.payload,
          },
        },
      };
    case RESET_LISTINGS.COMPLETED_LISTINGS:
      return {
        ...state,
        sellerProfile: {
          ...state.sellerProfile,
          completedListings: {
            ...state.sellerProfile.completedListings,
            loaded: true,
            data: { results: [], price_info: {} },
          },
        },
      };
    case RECEIVED_LISTINGS.MAIN:
      return {
        ...state,
        main: {
          ...state.main,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.MAIN:
      return {
        ...state,
        main: {
          ...state.main,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.ALL:
      return {
        ...state,
        all: {
          ...state.all,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.ALL:
      return {
        ...state,
        all: {
          ...state.all,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.PENDING:
      return {
        ...state,
        pending: {
          ...state.pending,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.PENDING:
      return {
        ...state,
        pending: {
          ...state.pending,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.PENDING_PRODUCT:
      return {
        ...state,
        pending_product: {
          ...state.pending_product,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.PENDING_PRODUCT:
      return {
        ...state,
        pending_product: {
          ...state.pending_product,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.DEACTIVATED:
      return {
        ...state,
        deactivated: {
          ...state.deactivated,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.DEACTIVATED:
      return {
        ...state,
        deactivated: {
          ...state.deactivated,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.LISTED:
      return {
        ...state,
        listed: {
          ...state.listed,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.LISTED:
      return {
        ...state,
        listed: {
          ...state.listed,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.SOLD:
      return {
        ...state,
        sold: {
          ...state.sold,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.SOLD:
      return {
        ...state,
        sold: {
          ...state.sold,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.CONFIRMED:
      return {
        ...state,
        confirmed: {
          ...state.confirmed,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.CONFIRMED:
      return {
        ...state,
        confirmed: {
          ...state.confirmed,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.SENT_TO_WAREHOUSE:
      return {
        ...state,
        sent_to_warehouse: {
          ...state.sent_to_warehouse,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.SENT_TO_WAREHOUSE:
      return {
        ...state,
        sent_to_warehouse: {
          ...state.sent_to_warehouse,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.AUTHENTICATED:
      return {
        ...state,
        authenticated: {
          ...state.authenticated,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.AUTHENTICATED:
      return {
        ...state,
        authenticated: {
          ...state.authenticated,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.APP_REJECTED:
      return {
        ...state,
        app_rejected: {
          ...state.app_rejected,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.APP_REJECTED:
      return {
        ...state,
        app_rejected: {
          ...state.app_rejected,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.WAREHOUSE_REJECTED:
      return {
        ...state,
        warehouse_rejected: {
          ...state.warehouse_rejected,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.WAREHOUSE_REJECTED:
      return {
        ...state,
        warehouse_rejected: {
          ...state.warehouse_rejected,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.TIMED_OUT:
      return {
        ...state,
        timed_out: {
          ...state.timed_out,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.TIMED_OUT:
      return {
        ...state,
        timed_out: {
          ...state.timed_out,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.SHIPPED_TO_CUSTOMER:
      return {
        ...state,
        shipped_to_customer: {
          ...state.shipped_to_customer,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.SHIPPED_TO_CUSTOMER:
      return {
        ...state,
        shipped_to_customer: {
          ...state.shipped_to_customer,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_LISTINGS.RECEIVED:
      return {
        ...state,
        received: {
          ...state.received,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_LISTINGS.RECEIVED:
      return {
        ...state,
        received: {
          ...state.received,
          loaded: false,
          data: [],
        },
      };
    default:
      return state;
  }
}
