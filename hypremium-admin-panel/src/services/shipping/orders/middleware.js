import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../shippingReducer.js';

import { getOrdersSuccess, GET_ORDERS, GET_ORDERS_BY_USER } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';


const path = '/orders';

const ordersMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_ORDERS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?q=${action.q}&sort_string=${action.sort.sortString}&sort_order=${action.sort.sortOrder}&states=${action.filter.state}&limit=${action.limit}&offset=${action.limit * action.offset}`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getOrdersSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  case GET_ORDERS_BY_USER:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, (`${path}/by_user/${action.user}`), setHeaders(session.idToken.jwtToken))
        .then(response => { next(getOrdersSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default ordersMiddleware;
