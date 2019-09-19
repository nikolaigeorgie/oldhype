import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../shippingReducer.js';

import { getOrderSuccess, GET_ORDER, UPDATE_ORDER_STATE } from './actions.js';
import {
  activateLoading,
  deactivateLoading
} from '../../ui/loading/actions.js';

const path = '/orders';

const ordersMiddleware = store => next => action => {
  next(action);

  switch (action.type) {
    case GET_ORDER:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getOrderSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;

    case UPDATE_ORDER_STATE:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}/state/${action.eventType}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getOrderSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;

    default:
      break;
  }
};

export default ordersMiddleware;
