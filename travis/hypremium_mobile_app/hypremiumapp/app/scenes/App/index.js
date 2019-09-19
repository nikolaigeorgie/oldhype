import React, { Component } from 'react';
import { Provider } from 'react-redux';
import { PushNotificationIOS } from 'react-native';
import '../../config';
import RootContainer from '../RootContainer';
import configureStore from '../../redux/store';
import { configurePushNotification } from '../../config/PushNotifications';

configurePushNotification(false, notification => {
  notification.finish(PushNotificationIOS.FetchResult.NoData);
});

const store = configureStore();

class App extends Component {
  render() {
    return (
      <Provider store={store}>
        <RootContainer />
      </Provider>
    );
  }
}

export default App;
