import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import {
  getListingsSuccess,
  GET_LISTINGS,
  GET_LISTINGS_BY_SELLER
} from './actions.js';
import {
  activateLoading,
  deactivateLoading
} from '../../ui/loading/actions.js';

const path = '/listings';

const listingsMiddleware = store => next => action => {
  next(action);
  switch (action.type) {
    case GET_LISTINGS:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${'search'}?${action.q ? `q=${action.q}&` : ''}sort_string=${
            action.sort.sortString
          }&sort_order=${action.sort.sortOrder}&states=${
            action.filter.state
          }&limit=${action.limit}&offset=${action.limit * action.offset}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getListingsSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;

    case GET_LISTINGS_BY_SELLER:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/by_seller/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getListingsSuccess({ results: response }));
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

export default listingsMiddleware;
