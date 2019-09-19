import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../inventoryReducer';

import { getCategoriesSuccess, GET_CATEGORIES } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/categories';

const categoriesMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_CATEGORIES:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, path, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getCategoriesSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default categoriesMiddleware;
