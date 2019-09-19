import { TOGGLE_FOLDER } from './actions.js';

const initialState = { 'inventory': false, 'shipping': false, 'people': false };

const sidebar = (state = initialState, action) => {
  const nextState = Object.assign({}, state);

  switch(action.type) {

  case TOGGLE_FOLDER:
    nextState[action.folder] = !nextState[action.folder];
    return nextState;

  default:
    return state;
  }
};

export default sidebar;
