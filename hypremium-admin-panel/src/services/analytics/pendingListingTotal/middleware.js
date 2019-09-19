import { API, Auth } from 'aws-amplify';
import { setHeaders } from '../../utilities.js';
import { apiName } from '../../inventory/inventoryReducer';
import { GET_PENDING_LISTING_TOTAL, getPendingListingTotalSuccess } from './actions.js';
import { activateLoading, deactivateLoading } from '../../ui/loading/actions.js';

const path = '/listings';

const pendingListingTotalMiddleware = store => next => action => {
  next(action);

  switch(action.type) {

  case GET_PENDING_LISTING_TOTAL:
    next(activateLoading());
    Auth.currentSession().then((session) => {
      API
        .get(apiName, `${path}/search?limit=1&offset=0&states=pending`, setHeaders(session.idToken.jwtToken))
        .then(response => { next(getPendingListingTotalSuccess(response.count)); next(deactivateLoading()); })
        .catch(error => { console.log(error); next(deactivateLoading()); })
      ;
    });
    break;

  default:
    break;
  }
};

export default pendingListingTotalMiddleware;
