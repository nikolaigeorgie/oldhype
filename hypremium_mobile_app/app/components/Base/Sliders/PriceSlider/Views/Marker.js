import React, { PureComponent } from 'react';
import { View } from 'react-native';
import styles from './styles';

export default class CustomMarker extends PureComponent {
  render() {
    return <View style={styles.marker} resizeMode="contain" />;
  }
}
