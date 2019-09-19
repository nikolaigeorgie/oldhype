import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../shippingReducer.js';

import { getOutboundShipmentsSuccess, GET_OUTBOUND_SHIPMENTS } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';


const path = '/outbound_shipments';

const outboundMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_OUTBOUND_SHIPMENTS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getOutboundShipmentsSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default outboundMiddleware;
