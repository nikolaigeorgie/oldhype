/* Actions */
import { RECEIVED_OFFERS, RESET_OFFERS } from './actions';

/* Initial State */
const initialState = {
  sellerOffers: {
    data: { results: [], count: 0, limit: 0, offset: 0 },
    loaded: false,
  },
  buyerOffers: {
    data: { results: [] },
    loaded: false,
  },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_OFFERS.SELLER:
      return {
        ...state,
        sellerOffers: {
          ...state.sellerOffers,
          loaded: true,
          data: {
            results: action.payload,
          },
        },
      };
    case RESET_OFFERS.SELLER:
      return {
        ...state,
        sellerOffers: {
          ...state.sellerOffers,
          data: {
            results: action.payload,
          },
        },
      };

    case RECEIVED_OFFERS.BUYER:
      return {
        ...state,
        buyerOffers: {
          ...state.buyerOffers,
          data: { results: action.payload },
        },
      };
    case RESET_OFFERS.BUYER:
      return {
        ...state,
        buyerOffers: {
          ...state.buyerOffers,
          data: { results: action.payload },
        },
      };
    case RECEIVED_OFFERS.MAIN:
      return {
        ...state,
        loaded: true,
        data: { results: action.payload },
      };
    case RESET_OFFERS.MAIN:
      return initialState;
    default:
      return state;
  }
}
