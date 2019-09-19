import { InventoryService } from 'hypremium-sdk';

export const RECEIVE_RELEASES = 'RECEIVE_RELEASES';
// actions
export const receiveReleases = releases => ({
  type: RECEIVE_RELEASES,
  payload: releases,
});
// thunk
export const fetchReleases = () => async dispatch => {
  const releases = await dispatch(InventoryService.releases.index());
  dispatch(receiveReleases(releases));
  return releases;
};
