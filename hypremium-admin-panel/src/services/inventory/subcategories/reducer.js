import { GET_SUBCATEGORIES_SUCCESS } from './actions.js';

const subcategories = (state = [], action) => {
  switch(action.type) {

  case GET_SUBCATEGORIES_SUCCESS:
    return action.subcategories;

  default:
    return state;
  }
};

export default subcategories;
