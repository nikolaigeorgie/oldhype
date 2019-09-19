import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

class ModalWrapperView extends PureComponent {
  render() {
    return <View style={styles.container}>{this.props.children}</View>;
  }
}

export default ModalWrapperView;
