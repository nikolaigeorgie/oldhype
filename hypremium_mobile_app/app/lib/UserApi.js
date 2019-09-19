import { reportError } from './utils/ErrorHandling/ErrorHandling';
import { refreshSellerInfo } from './AmplifyUtils';

export const refreshUser = async dispatch => {
  try {
    await dispatch(refreshSellerInfo());
  } catch (err) {
    dispatch(reportError(err));
  }
};
