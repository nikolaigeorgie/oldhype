import { API, Auth } from 'aws-amplify';
import { setHeaders, setBody } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import {
  getProductSuccess,
  GET_PRODUCT,
  EDIT_PRODUCT,
  UPDATE_PRODUCT_STATE,
  REJECT_PRODUCT,
  DELETE_PRODUCT,
  ADD_PRODUCT,
  UPDATE_STATE
} from './actions.js';
import {
  activateLoading,
  deactivateLoading
} from '../../ui/loading/actions.js';

import { getListingsByProductSuccess } from '../listings/actions.js';

const path = '/products';

const productProfileMiddleware = store => next => action => {
  next(action);

  switch (action.type) {
    case REJECT_PRODUCT:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}/state/reject`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next({ type: UPDATE_STATE, payload: 'rejected' });
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case GET_PRODUCT:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.get(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next(getProductSuccess(response));
            next(getListingsByProductSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case ADD_PRODUCT:
      next(activateLoading());
      Auth.currentSession().then(session => {
        const jwtToken = session.idToken.jwtToken;
        let myInit = { body: action.product, ...setHeaders(jwtToken) };
        API.post(apiName, path, myInit)
          .then(response => {
            action.callback(response.id);
            next(getProductSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            alert('creating a product failed');
            next(deactivateLoading());
          });
      });
      break;
    case EDIT_PRODUCT:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.put(
          apiName,
          path,
          Object.assign(
            setHeaders(session.idToken.jwtToken),
            setBody(action.product)
          )
        )
          .then(response => {
            next(getProductSuccess(response));
            next(getListingsByProductSuccess(response));
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case DELETE_PRODUCT:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.del(
          apiName,
          `${path}/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next({ type: DELETE_PRODUCT });
            next(deactivateLoading());
          })
          .catch(error => {
            console.log(error);
            next(deactivateLoading());
          });
      });
      break;
    case UPDATE_PRODUCT_STATE:
      next(activateLoading());
      Auth.currentSession().then(session => {
        API.put(
          apiName,
          `/${'listings'}/approve_product/${action.id}`,
          setHeaders(session.idToken.jwtToken)
        )
          .then(response => {
            next({ type: UPDATE_STATE, payload: 'approved' });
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

export default productProfileMiddleware;
