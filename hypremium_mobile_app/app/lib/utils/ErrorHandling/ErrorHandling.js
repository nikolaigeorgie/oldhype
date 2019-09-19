import AppConfig from '../../../config/AppConfig';

export function reportError(param) {
  let error = param;
  if (!(error instanceof Error)) {
    error = new Error(error.message);
  }
  if (error && error.message && error.message.includes('{')) {
    const jsonObject = JSON.parse(error.message);
    error = new Error(jsonObject.message);
    AppConfig.bugsnag.notify(error);
    return error.message || 'Sorry, something went wrong.';
  }
  AppConfig.bugsnag.notify(error);
  return 'Sorry, something went wrong.';
}

export function errorMessage(message) {
  if (message === 'Already found an entry for the provided username.') {
    return 'Username or email is already registered.';
  } else if (message === 'An account with the phone_number already exists.') {
    return 'This phone number is already registered.';
  }

  return message;
}

export const errorMessageMap = {
  stripeErrors: {
    balance_insufficient:
      'You do not have sufficient funds to withdraw. Please Contact support if you have any questions.',
    resource_missing:
      'There was an issue with your payout method. Please try again, or add another payout source.',
  },
  addressValidationErrors: {},
};
