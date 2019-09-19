import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../../shipping/shippingReducer';
import { GET_INBOUND_ORDER_TOTAL, getInboundOrderTotalSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/orders';

const inboundOrderTotalMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_INBOUND_ORDER_TOTAL:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?limit=1&offset=0&states=seller_shipped_to_warehouse`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getInboundOrderTotalSuccess(response.count)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default inboundOrderTotalMiddleware;
