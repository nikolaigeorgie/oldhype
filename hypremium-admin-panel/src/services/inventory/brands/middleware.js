import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import {
  getBrandsSuccess, GET_BRANDS,
  getBrandSuccess, GET_BRAND,
} from './actions.js';

import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/brands';

const brandsMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_BRANDS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, path, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getBrandsSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  case GET_BRAND:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, (`${path}/${action.id}`), setHeaders(session.idToken.jwtToken))
        .then(response => { next(getBrandSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default brandsMiddleware;
