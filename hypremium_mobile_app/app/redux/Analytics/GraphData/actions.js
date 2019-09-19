import { AnalyticsService } from 'hypremium-sdk';

/* Thunks */
export const getGraphData = id => async dispatch => {
  const graphData = await dispatch(AnalyticsService.graphData.get({ id }));
  return graphData;
};
