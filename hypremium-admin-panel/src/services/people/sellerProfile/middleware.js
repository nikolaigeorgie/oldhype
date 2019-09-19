import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../peopleReducer';
import {
  getSellerSuccess,
  GET_SELLER,
  UPDATE_SELLER_STATE
} from './actions.js';
import {
  activateLoading,
  deactivateLoading
} from '../../ui/loading/actions.js';

const path = '/seller_profiles';

const sellerProfileMiddleware = store => next => action => {
  next(action);

  switch (action.type) {
    case GET_SELLER:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getSellerSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;

    case UPDATE_SELLER_STATE:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}/state/${action.eventType}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getSellerSuccess(response));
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

export default sellerProfileMiddleware;
