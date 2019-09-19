/* Actions */
import {
  RECEIVED_SELLER_PROFILE,
  RECEIVED_PAYOUT_OPTIONS,
  RESET_SELLER_PROFILE,
  RESET_PAYOUT_OPTIONS,
  CHANGE_STRIPE_ONBOARDING,
  RECEIVE_SELLER_PROFILE,
  TOGGLE_VACATION_MODE,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  id: 0,
  addressId: 0,
  state: '',
  strikes: 0,
  autoAllow: false,
  authenticatedBalance: 0,
  unauthenticatedBalance: 0,
  vacationMode: false,
  refreshedTokens: false,
  points: 0,
  misc: {
    stripeOnBoardingStatus: 'none',
    payoutOptions: {
      loaded: false,
      data: { bank_accounts: [], debit_cards: [] },
    },
  },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVE_SELLER_PROFILE:
      return {
        ...state,
        refreshedTokens: action.payload.refreshed_tokens,
        loaded: true,
      };
    case RECEIVED_SELLER_PROFILE:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_PAYOUT_OPTIONS:
      return {
        ...state,
        misc: {
          ...state.misc,
          payoutOptions: {
            ...state.misc.payoutOptions,
            data: action.payload,
            loaded: true,
          },
        },
      };
    case RESET_SELLER_PROFILE:
      return {
        ...initialState,
        misc: state.misc,
      };
    case RESET_PAYOUT_OPTIONS:
      return {
        ...state,
        misc: {
          ...state.misc,
          payoutOptions: initialState.misc.payoutOptions,
        },
      };
    case CHANGE_STRIPE_ONBOARDING:
      return {
        ...state,
        misc: {
          stripeOnBoardingStatus: action.payload,
        },
      };

    case TOGGLE_VACATION_MODE:
      return {
        ...state,
        vacationMode: action.payload,
      };
    default:
      return state;
  }
}
