import { RECEIVE_USER_FAVORITES, REMOVE_USER_FAVORITE } from './actions';

const initialState = {
  favorites: {},
  count: -1,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case RECEIVE_USER_FAVORITES:
      return {
        ...state,
        count: action.payload.count,
        favorites: {
          ...state.favorites,
          ...action.payload.favorites,
        },
      };
    case REMOVE_USER_FAVORITE:
      return {
        ...state,
        count: state.count - 1,
        favorites: Object.keys(state.favorites).reduce(
          (acc, key) =>
            +key === action.payload
              ? acc
              : {
                  ...acc,
                  [key]: state.favorites[key],
                },
          {},
        ),
      };
    default:
      return state;
  }
};

export default reducer;
