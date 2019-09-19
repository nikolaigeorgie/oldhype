import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import { getProductsSuccess, GET_PRODUCTS, GET_PRODUCTS_BY_BRAND, GET_PRODUCTS_BY_IDS } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/products';

const productsMiddleware = store => next => action => {
  next(action);
  const productEndpoint = (action.q && !(/^\s*$/.test(action.q))) ? 'search': 'filter_all';
  switch(action.type) {

  case GET_PRODUCTS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(
          apiName, (`${path}/${productEndpoint}?q=${action.q}&sort_string=${action.sort.sortString}&sort_order=${action.sort.sortOrder}&subcategories=${action.filter.subcategory}&limit=${action.limit}&offset=${action.limit * action.offset}&states=${action.filter.state}`),
          setHeaders(session.idToken.jwtToken),
        )
        .then(response => { next(getProductsSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  case GET_PRODUCTS_BY_BRAND:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, (`${path}/filter_all?brands=${action.id}&limit=${action.limit}&offset=${action.limit * action.offset}`), setHeaders(session.idToken.jwtToken))
        .then(response => { next(getProductsSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  case GET_PRODUCTS_BY_IDS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, (`${path}/ids/${action.ids.join('+')}`), setHeaders(session.idToken.jwtToken))
        .then(response => { next(getProductsSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default productsMiddleware;
