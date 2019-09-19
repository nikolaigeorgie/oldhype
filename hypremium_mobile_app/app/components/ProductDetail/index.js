import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text } from 'react-native';
import styles from './styles';

class ProductDetail extends Component {
  render() {
    return (
      <View style={styles.wrapper}>
        <Text style={styles.category}>{this.props.categoryName}</Text>
        <View style={styles.titleContainer}>
          <Text
            numberOfLines={3}
            adjustsFontSizeToFit
            minimumFontScale={0.4}
            style={styles.productName}
          >
            {this.props.productName}
          </Text>
        </View>
      </View>
    );
  }
}

ProductDetail.propTypes = {
  productName: PropTypes.string.isRequired,
  categoryName: PropTypes.string.isRequired,
};

export default ProductDetail;
