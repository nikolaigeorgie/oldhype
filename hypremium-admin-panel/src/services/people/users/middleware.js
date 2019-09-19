import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../peopleReducer';
import { GET_USERS, getUsersSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/users';

const usersMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_USERS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?q=${action.q}&sort_string=${action.sort.sortString}&sort_order=${action.sort.sortOrder}&limit=${action.limit}&offset=${action.limit * action.offset}`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getUsersSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default usersMiddleware;
