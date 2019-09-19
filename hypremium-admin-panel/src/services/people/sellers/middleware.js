import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../peopleReducer';
import { GET_SELLERS, getSellersSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/seller_profiles';

const sellersMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_SELLERS:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?q=${action.q}&sort_string=${action.sort.sortString}&sort_order=${action.sort.sortOrder}&states=${action.filter.state}&stripe=${action.filter.stripe}&limit=${action.limit}&offset=${action.limit * action.offset}`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getSellersSuccess(response)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default sellersMiddleware;
