import { ACTIVATE_LOADING, DEACTIVATE_LOADING } from './actions.js';


const loading = (state = 0, action) => {
  switch(action.type) {

  case ACTIVATE_LOADING:
    return state + 1;

  case DEACTIVATE_LOADING:
    return state - 1;

  default:
    return state;
  }
};

export default loading;
