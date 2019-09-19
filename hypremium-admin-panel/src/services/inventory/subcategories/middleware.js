import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import { getSubcategoriesSuccess, GET_SUBCATEGORIES } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/subcategories';

const subcategoriesMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_SUBCATEGORIES:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, path, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getSubcategoriesSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default subcategoriesMiddleware;
