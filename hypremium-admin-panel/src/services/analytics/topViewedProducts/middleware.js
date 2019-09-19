import { getTopViewedProductsSuccess, GET_TOP_VIEWED_PRODUCTS } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';
import ga from '../../../config/ga-config.js';

const topViewedProductsMiddleware = store => next => action => {
  next(action);

  if (action.client) {
    action.client.init({ 'clientId': ga.CLIENT_ID, 'apiKey': ga.API_KEY, 'scope': 'profile', }).then(() => {
      switch(action.type) {

      case GET_TOP_VIEWED_PRODUCTS:
        next(activateLoading());
        action.client.request({
          path: '/v4/reports:batchGet',
          root: 'https://analyticsreporting.googleapis.com/',
          method: 'POST',
          body: {
            reportRequests: [{
              viewId: ga.VIEW_ID,
              dateRanges: [{ startDate: '28daysAgo', endDate: 'today' }],
              metrics: [{ expression: 'ga:totalEvents' }, { expression: 'ga:eventValue' }],
              dimensions: [{ name: 'ga:eventLabel' }],
              dimensionFilterClauses: [{ filters: [{ dimensionName: 'ga:eventAction', operator: 'EXACT', expressions: ['Product Name'] }] }],
              orderBys: [{ fieldName: 'ga:totalEvents', sortOrder: 'DESCENDING' }],
              pageSize: '5',
            }]
          }
        })
          .then((response) => { console.log(response); next(getTopViewedProductsSuccess(response)); next(deactivateLoading()); })
          .catch((err) => { console.log(err); next(deactivateLoading()); });
        break;

      default:
        break;
      }
    });
  }

};

export default topViewedProductsMiddleware;
