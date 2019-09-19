import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../../people/peopleReducer';
import { GET_USER_TOTAL, getUserTotalSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/users';

const userTotalMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_USER_TOTAL:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?limit=1&offset=0`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getUserTotalSuccess(response.count)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default userTotalMiddleware;
