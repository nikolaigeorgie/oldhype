import { TOGGLE_LISTENER } from './actions';

const initialState = {
  triggeredListener: false,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case TOGGLE_LISTENER:
      return {
        triggeredListener: !state.triggeredListener,
      };
    default:
      return state;
  }
};

export default reducer;
