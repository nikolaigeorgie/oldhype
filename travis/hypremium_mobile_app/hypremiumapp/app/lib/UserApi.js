import { reportError } from '../redux/Errors/actions';
import { refreshSellerInfo } from './AmplifyUtils';

export const refreshUser = async dispatch => {
  try {
    await dispatch(refreshSellerInfo());
  } catch (err) {
    await dispatch(reportError(err));
  }
};
