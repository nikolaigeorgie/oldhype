import { API, Auth } from 'aws-amplify';
import { setHeaders, setBody } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import {
  getListingSuccess,
  receiveEditedListing,
  GET_LISTING,
  UPDATE_LISTING_STATE,
  DELETE_LISTING,
  EDIT_LISTING
} from './actions.js';
import {
  activateLoading,
  deactivateLoading
} from '../../ui/loading/actions.js';

const path = '/listings';

const listingProfileMiddleware = store => next => action => {
  next(action);

  switch (action.type) {
    case UPDATE_LISTING_STATE:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}/state/${action.eventType}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getListingSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;

    case GET_LISTING:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getListingSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case EDIT_LISTING:
      Auth.currentSession().then(session => {
        API.put(
          apiName,
          path,
          Object.assign(
            setHeaders(session.idToken.jwtToken),
            setBody(action.body)
          )
        )
          .then(response => {
            console.log(response);
            next(deactivateLoading());
            next(receiveEditedListing(response));
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case DELETE_LISTING:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.del(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next({ type: DELETE_LISTING });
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

export default listingProfileMiddleware;
