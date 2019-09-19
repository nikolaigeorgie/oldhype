/* Actions */
import {
  RECEIVED_SELLER_PROFILE,
  RECEIVED_BALANCES,
  RECEIVED_TRANSACTIONS,
  RECEIVED_PAYOUT_OPTIONS,
  RESET_SELLER_PROFILE,
  RESET_BALANCES,
  RESET_TRANSACTIONS,
  RESET_PAYOUT_OPTIONS,
  CHANGE_STRIPE_ONBOARDING,
  RECEIVE_SELLER_PROFILE,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  id: 0,
  addressId: 0,
  state: '',
  strikes: 0,
  autoAllow: false,
  misc: {
    stripeOnBoardingStatus: 'none',
    stripeBalances: {
      loaded: false,
      data: {
        available: [{ amount: 0 }],
        pending: [{ amount: 0 }],
      },
    },
    payoutOptions: {
      loaded: false,
      data: { bank_accounts: [], debit_cards: [] },
    },
    stripeTransactions: { loaded: false, data: [] },
  },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVE_SELLER_PROFILE:
      return {
        ...state,
        refreshedTokens: action.payload.refreshed_tokens,
      };
    case RECEIVED_SELLER_PROFILE:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_BALANCES:
      return {
        ...state,
        misc: {
          ...state.misc,
          stripeBalances: {
            ...state.misc.stripeBalances,
            data: action.payload,
            loaded: true,
          },
        },
      };
    case RECEIVED_TRANSACTIONS:
      return {
        ...state,
        misc: {
          ...state.misc,
          stripeTransactions: {
            ...state.misc.stripeTransactions,
            data: action.payload,
            loaded: true,
          },
        },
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
    case RESET_BALANCES:
      return {
        ...state,
        misc: {
          ...state.misc,
          stripeBalances: initialState.misc.stripeBalances,
        },
      };
    case RESET_TRANSACTIONS:
      return {
        ...state,
        misc: {
          ...state.misc,
          stripeTransactions: initialState.misc.stripeTransactions,
        },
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
    default:
      return state;
  }
}
