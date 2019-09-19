import React, { Component } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SpinningCircleLoader from '../../../Lottie/SpinningCircleLoader';

class OffersForProductListFooter extends Component {
  render() {
    if (this.props.isLoading) {
      return (
        <View style={[styles.mainContainer, styles.loaderContainer]}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }

    return (
      <View style={styles.mainContainer}>
        <Text style={styles.text}>Offers up to Date</Text>
      </View>
    );
  }
}

OffersForProductListFooter.propTypes = {
  isLoading: PropTypes.bool.isRequired,
};

export default OffersForProductListFooter;
