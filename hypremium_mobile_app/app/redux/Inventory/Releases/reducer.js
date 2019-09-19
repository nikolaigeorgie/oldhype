import { RECEIVE_RELEASES } from './actions';

export default function reducer(state = [], action) {
  switch (action.type) {
    case RECEIVE_RELEASES:
      return action.payload;
    default:
      return state;
  }
}
