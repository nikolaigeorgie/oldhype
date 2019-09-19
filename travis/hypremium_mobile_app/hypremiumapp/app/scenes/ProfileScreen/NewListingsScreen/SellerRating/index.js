import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import styles from './styles';

export default class SellerRating extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.sellerRating}>Seller Points</Text>
        <Text style={styles.sellerRatingNumber}>{this.props.sellerPoints}</Text>
      </View>
    );
  }
}

SellerRating.propTypes = {
  sellerPoints: PropTypes.number.isRequired,
};
