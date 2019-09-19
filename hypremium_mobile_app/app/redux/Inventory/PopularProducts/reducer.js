import { RECEIVE_POPULAR_PRODUCT } from './actions';

const initialState = [];

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case RECEIVE_POPULAR_PRODUCT:
      return action.payload;
    default:
      return state;
  }
};

export default reducer;
