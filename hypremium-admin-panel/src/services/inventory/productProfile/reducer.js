import {
  GET_PRODUCT_SUCCESS,
  GET_PRODUCT,
  CLEAR_PRODUCT,
  DELETE_PRODUCT,
  UPDATE_STATE
} from './actions.js';

const productProfile = (state = null, action) => {
  switch (action.type) {
    case GET_PRODUCT_SUCCESS:
      return action.product;
    case UPDATE_STATE:
      return {
        ...state,
        state: action.payload
      };
    case GET_PRODUCT:
      return null;
    case CLEAR_PRODUCT:
    case DELETE_PRODUCT:
      return null;
    default:
      return state;
  }
};

export default productProfile;
