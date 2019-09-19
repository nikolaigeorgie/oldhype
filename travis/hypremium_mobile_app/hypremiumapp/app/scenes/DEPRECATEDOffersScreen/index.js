import React, { PureComponent } from 'react';
import { Actions as NavigationActions } from 'react-native-router-flux';
import OffersScreenView from './Views';

class OffersScreen extends PureComponent {
  render() {
    return <OffersScreenView onPressBack={NavigationActions.pop} />;
  }
}

export default OffersScreen;
