/* Actions */
import {
  RECEIVED_SIZES,
  RECEIVED_FAQ,
  RECEIVED_SETTINGS,
  RESET_FAQ,
  RESET_SIZES,
  RECEIVED_FEES,
  RESET_SETTINGS,
} from './actions';

/* Initial State */
const initialState = {
  loaded: false,
  faq: [{ id: '', type: '' }],
  sizes: {
    clothingSizes: [],
    pantSizes: [],
    shoeSizes: [],
  },
  fees: {
    hyprPercentFee: 0.095,
    hyprPercentFeeLevel1: 0.09,
    hyprPercentFeeLevel2: 0.085,
    hyprPercentFeeLevel3: 0.08,
    hyprPercentFeeLevel4: 0.075,
    hyprSellerShippingFlatFee: null,
    hyprBuyerShippingFlatFee: null,
    stripePercentFee: null,
    stripeFlatFee: null,
    stripeDepositBankFlatFee: null,
    stripeDepositCardPercentFee: null,
  },
  settings: {
    notificationSettings: { headers: [], data: [[], []] },
    loaded: false,
  },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_SIZES:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_FAQ:
      return {
        ...state,
        ...action.payload,
        loaded: true,
      };
    case RECEIVED_FEES:
      return {
        ...state,
        fees: action.payload,
        loaded: true,
      };
    case RECEIVED_SETTINGS:
      return {
        ...state,
        settings: {
          notificationSettings: { ...action.payload },
          loaded: true,
        },
      };
    case RESET_SIZES:
      return initialState;
    case RESET_FAQ:
      return initialState;
    case RESET_SETTINGS:
      return {
        ...state,
        settings: {
          notificationSettings: {},
          loaded: false,
        },
      };
    default:
      return state;
  }
}
