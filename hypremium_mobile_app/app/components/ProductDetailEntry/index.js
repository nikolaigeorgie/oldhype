import React, { Component } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ProductDetailEntry extends Component {
  render() {
    const { productKey, productValue } = this.props;
    return (
      <View style={styles.wrapper}>
        <Text style={styles.detailKey}>{productKey}</Text>
        <Text style={styles.detailText}>{` ${
          productValue === '' ? 'Not available' : productValue
        }`}</Text>
      </View>
    );
  }
}

ProductDetailEntry.propTypes = {
  productKey: PropTypes.string.isRequired,
  productValue: PropTypes.string.isRequired,
};

export default ProductDetailEntry;
