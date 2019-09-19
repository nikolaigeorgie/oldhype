import { InventoryService } from 'hypremium-sdk';

export const RECEIVE_FEATURES = 'RECEIVE_FEATURES';

// actions
export const receiveFeatures = features => ({
  type: RECEIVE_FEATURES,
  payload: features,
});

// thunk
export const fetchFeatures = () => async dispatch => {
  const feat = await dispatch(InventoryService.features.index());
  dispatch(receiveFeatures(feat));
  return feat;
};
