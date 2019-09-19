// Global application configuration resides here
import { NativeModules } from 'react-native';
import { Client } from 'bugsnag-react-native';
import EnvironmentConfig from './EnvironmentConfig.json';

const {
  RNConfig: { buildEnvironment },
} = NativeModules;

const environment =
  buildEnvironment === 'production' ? 'production' : 'staging';

const bugsnag = new Client('8d4bb062bf3faafb085bd6642eb76b1d');

/* eslint-disable no-console */
console.log(`Running in environment ${environment}`);
// Gets rid of development environment picture errors
console.ignoredYellowBox = [
  'Possible Unhandled Promise Rejection ',
  'Remote debugger',
];
/* eslint-enable no-console */

/*
 * Required for atob, bota functionality as RN does not support it
 */

if (!global.btoa) {
  global.btoa = require('base-64').encode;
}

if (!global.atob) {
  global.atob = require('base-64').decode;
}

const getApiServer = () => EnvironmentConfig[environment].apiServer;
const getStripeKey = () => EnvironmentConfig[environment].stripeKey;
const getMerchantId = () => EnvironmentConfig[environment].merchantId;
const getCodePushKey = () => EnvironmentConfig[environment].codePushKey;
const getPublishableKey = () => EnvironmentConfig[environment].publishableKey;

export default {
  // font scaling override - RN default is on
  allowTextFontScaling: true,
  apiServer: getApiServer(),
  stripeKey: getStripeKey(),
  merchantId: getMerchantId(),
  codePushKey: getCodePushKey(),
  publishableKey: getPublishableKey(),
  minimumPurchaseHistory: 3,
  environment,
  bugsnag,
};
