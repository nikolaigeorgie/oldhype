/* Actions */
import {
  RECEIVED_PRODUCTS,
  RESET_PRODUCTS,
  SET_MAIN_FILTERS,
  SET_SEARCH_FILTERS,
  SET_SEARCH_QUERY,
  RECEIVED_TRENDING_PRODUCTS,
  RECEIVED_HIGHEST_OFFERS,
  RECEIVED_NEWEST_PRODUCTS,
  REMOVE_FAVORITED,
} from './actions';

/* Initial State */
const initialState = {
  main: { loaded: false, data: [], filters: [] },
  brand: { loaded: false, data: [], filters: [] },
  category: { loaded: false, data: [], filters: [] },
  popular: { loaded: false, data: [] },
  recent: { loaded: false, data: [] },
  curated: { loaded: false, data: [] },
  search: { loaded: false, data: [], filters: [], query: '' },
  favorited: { loaded: false, data: [] },
  topSearches: {
    user: {
      loaded: false,
      data: ['Supreme', 'Hoodies', 'Shoes', 'Kith', 'Tshirt'],
    },
    global: { loaded: false, data: [] },
  },
  trendingProducts: { loaded: false, data: { results: [] } },
  highestOffers: { loaded: false, data: { results: [] } },
  newestProducts: {
    loaded: false,
    data: { offset: 0, limit: 20, results: [] },
  },
  newestProductsReleases: {
    loaded: false,
    data: { offset: 0, limit: 20, results: [], count: 0 },
  },
};

/* Reducer */
export default function reducer(state = initialState, action) {
  switch (action.type) {
    case RECEIVED_PRODUCTS.MAIN:
      return {
        ...state,
        main: {
          ...state.main,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.MAIN:
      return {
        ...state,
        main: {
          ...state.main,
          loaded: false,
          data: [],
        },
      };

    case RECEIVED_PRODUCTS.BRAND:
      return {
        ...state,
        brand: {
          ...state.brand,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.BRAND:
      return {
        ...state,
        brand: {
          ...state.brand,
          loaded: false,
          data: [],
        },
      };

    case RECEIVED_PRODUCTS.CATEGORY:
      return {
        ...state,
        category: {
          ...state.category,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.CATEGORY:
      return {
        ...state,
        category: {
          ...state.category,
          loaded: false,
          data: [],
        },
      };

    case SET_MAIN_FILTERS:
      return {
        ...state,
        main: {
          ...state.main,
          filters: action.payload,
        },
      };

    case RECEIVED_PRODUCTS.POPULAR:
      return {
        ...state,
        popular: {
          ...state.popular,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.POPULAR:
      return {
        ...state,
        popular: {
          ...state.popular,
          loaded: false,
          data: [],
        },
      };

    case RECEIVED_PRODUCTS.RECENT:
      return {
        ...state,
        recent: {
          ...state.recent,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.RECENT:
      return {
        ...state,
        recent: {
          ...state.recent,
          loaded: false,
          data: [],
        },
      };

    case RECEIVED_PRODUCTS.CURATED:
      return {
        ...state,
        curated: {
          ...state.curated,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.CURATED:
      return {
        ...state,
        curated: {
          ...state.curated,
          loaded: false,
          data: [],
        },
      };

    case RECEIVED_PRODUCTS.SEARCH:
      return {
        ...state,
        search: {
          ...state.search,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.SEARCH:
      return {
        ...state,
        search: {
          ...state.search,
          loaded: false,
          data: [],
        },
      };
    case RECEIVED_PRODUCTS.FAVORITED:
      return {
        ...state,
        favorited: {
          ...state.favorited,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.FAVORITED:
      return {
        ...state,
        favorited: {
          ...state.favorited,
          loaded: false,
          data: [],
        },
      };
    case REMOVE_FAVORITED:
      return {
        ...state,
        favorited: {
          loaded: true,
          data: state.favorited.data.filter(fav => fav.id !== action.payload),
        },
      };
    case SET_SEARCH_FILTERS:
      return {
        ...state,
        search: {
          ...state.search,
          filters: action.payload,
        },
      };
    case SET_SEARCH_QUERY:
      return {
        ...state,
        search: {
          ...state.search,
          query: action.payload,
        },
      };
    case RECEIVED_TRENDING_PRODUCTS:
      return {
        ...state,
        trendingProducts: {
          ...state.trendingProducts,
          loaded: true,
          data: action.payload,
        },
      };
    case RECEIVED_HIGHEST_OFFERS:
      return {
        ...state,
        highestOffers: {
          ...state.highestOffers,
          loaded: true,
          data: action.payload,
        },
      };
    case RECEIVED_PRODUCTS.NEW:
      return {
        ...state,
        newestProducts: {
          ...state.newestProducts,
          loaded: true,
          data: action.payload,
        },
      };
    case RESET_PRODUCTS.NEW:
      return {
        ...state,
        newestProducts: {
          ...state.newestProducts,
          loaded: false,
          newestProducts: { loaded: false, data: { results: [] } },
        },
      };
    case RECEIVED_PRODUCTS.NEW_RELEASES:
      return {
        ...state,
        newestProductsReleases: {
          ...state.newestProductsReleases,
          loaded: true,
          data: action.payload,
        },
      };
    default:
      return state;
  }
}
