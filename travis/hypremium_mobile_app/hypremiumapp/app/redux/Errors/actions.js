// Actions
export const ERROR_OCCURRED = 'HP.ERRORS.ERROR_OCCURRED';
export const RESET_ERRORS = 'HP.ERRORS.RESET_ERRORS';

// Action Creators
export function reportError(payload) {
  return { type: ERROR_OCCURRED, payload };
}

export function resetErrors(payload) {
  return { type: RESET_ERRORS, payload };
}

// Utility functions
const parseJsonErrors = json =>
  json.errors.reduce((accum, elem) => {
    if (elem.detail) {
      return `${accum}${elem.detail}\n`;
    }
    return `${accum}${elem.title}\n`;
  }, '');

export const handleApiError = (error, dispatch, source = 'Server') => {
  if (error.response !== undefined) {
    return error.response
      .json()
      .then(errorJson => {
        const errorText = parseJsonErrors(errorJson);
        return dispatch(reportError(errorText));
      })
      .catch(() => {
        const errorMessage = "I'm sorry, there was an error. Please try again.";
        return dispatch(reportError(errorMessage));
      });
  }
  return dispatch(reportError(`${source}: ${error}`));
};
