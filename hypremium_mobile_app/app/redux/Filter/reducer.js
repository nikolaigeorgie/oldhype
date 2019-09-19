import {
  RESET_FILTERS,
  UPDATE_FILTERS,
  SETUP_FILTER_SELECTION,
} from './actions';

const INITIAL_STATE = {
  loaded: false,
  appliedFilters: {
    filteredSubCategories: '',
    filteredBrands: '',
    filteredSizes: '',
    priceFloor: '',
    priceCeiling: '',
    availability: 'all',
  },
  filterCount: 0,

  // FILTER MODAL STATE
  coreData: {
    brands: [],
    clothingSizes: [],
    pantSizes: [],
    shoeSizes: [],
    subcategories: [],
  },
  activeFilters: {
    categories: 0,
    brands: 0,
    clothingSizes: 0,
    shoeSizes: 0,
    pantSizes: 0,
  },
};

/* Reducer */
export default function reducer(state = INITIAL_STATE, action) {
  switch (action.type) {
    case UPDATE_FILTERS:
      return action.payload;
    case RESET_FILTERS:
      return {
        ...INITIAL_STATE,
        coreData: state.coreData,
      };
    case SETUP_FILTER_SELECTION:
      return {
        ...state,
        coreData: action.payload,
      };
    default:
      return state;
  }
}
