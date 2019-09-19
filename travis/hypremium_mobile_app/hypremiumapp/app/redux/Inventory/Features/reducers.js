import { RECEIVE_FEATURES } from './actions';

export default function reducer(state = [], action) {
  switch (action.type) {
    case RECEIVE_FEATURES:
      return action.payload;
    default:
      return state;
  }
}
