export const UPDATE_FILTERS = 'HP.FILTERS.UPDATE_FILTERS';
export const RESET_FILTERS = 'HP.FILTERS.RESET_FILTERS';
export const SETUP_FILTER_SELECTION = 'HP.FILTERS.SETUP_FILTER_SELECTION';

export const updateFilters = payload => async dispatch =>
  dispatch({ type: UPDATE_FILTERS, payload });

export const resetFilters = () => async dispatch =>
  dispatch({ type: RESET_FILTERS });

export const updateFilterSelectionStates = payload => async dispatch =>
  dispatch({ type: SETUP_FILTER_SELECTION, payload });
