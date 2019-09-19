/**
 * Hypremium Mobile App
 * @flow
 */
import { TextInput, Text, PushNotificationIOS } from 'react-native';
import { startApp } from './app/navigation/NavigationRouter';

import './app/config';
import { configurePushNotification } from './app/config/PushNotifications';

configurePushNotification(false, notification => {
  notification.finish(PushNotificationIOS.FetchResult.NoData);
});

if (Text.defaultProps == null) Text.defaultProps = {};
Text.defaultProps.allowFontScaling = false;
TextInput.allowFontScaling = false;

startApp();
