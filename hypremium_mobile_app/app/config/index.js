import Amplify, { Analytics } from 'aws-amplify';
import { config } from 'hypremium-sdk';
import AppConfig from './AppConfig';

// Amplify.Logger.LOG_LEVEL = 'DEBUG';
Amplify.configure(config[AppConfig.environment]);

Analytics.configure({
  disabled: true,
});
