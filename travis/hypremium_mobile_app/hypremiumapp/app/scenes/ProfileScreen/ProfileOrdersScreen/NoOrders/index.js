import React, { Component } from 'react';
import { View, Text } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import ShoppingCartAnimation from '../../../../components/Lottie/ShoppingCartAnimation';
import SettingsModalButton from '../../../../components/Base/Buttons/SettingsModalButton';
import styles from './styles';

class NoOrders extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.centerNoContentIcon}>
          <ShoppingCartAnimation />
        </View>
        <View style={styles.centerNoContent}>
          <Text style={styles.noContentHeader}>Start Shopping</Text>
          <Text style={styles.noContentText}>
            Browse our exclusive selections of shirts, {'\n'}
            jackets, hoodies, and much more.
          </Text>

          <SettingsModalButton
            style={styles.browseButton}
            textStyle={styles.browseButtonText}
            buttonText="Browse our store"
            onPress={NavigationActions.tabbar}
          />
        </View>
      </View>
    );
  }
}

export default NoOrders;
