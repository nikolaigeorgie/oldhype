/* Actions */
import { USER_LOGOUT } from './actions';

/* Reducer */
import appReducer from '../store/appReducer';

export default function reducer(prevState, action) {
  let state = prevState;

  if (action.type === USER_LOGOUT) {
    state = {
      static: prevState.static,
      inventory: prevState.inventory,
    };
  }

  return appReducer(state, action);
}
