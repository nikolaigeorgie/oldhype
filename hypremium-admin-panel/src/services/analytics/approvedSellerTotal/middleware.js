import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../../people/peopleReducer';
import { GET_APPROVED_SELLER_TOTAL, getApprovedSellerTotalSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/seller_profiles';

const approvedSellerTotalMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_APPROVED_SELLER_TOTAL:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?limit=1&offset=0&states=approved`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getApprovedSellerTotalSuccess(response.count)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default approvedSellerTotalMiddleware;
