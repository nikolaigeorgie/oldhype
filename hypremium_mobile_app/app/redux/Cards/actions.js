export const CARD_SCANNED = 'HP.CORE.CARD_SCANNED';
export const CLEAR_STATE = 'HP.CORE.CLEAR_STATE';

export const creditCardScanned = card => async dispatch => {
  return dispatch({ type: CARD_SCANNED, payload: card });
};

export const clearCardState = () => async dispatch => {
  return dispatch({ type: CLEAR_STATE });
};
