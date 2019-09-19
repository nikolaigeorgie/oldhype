import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class ProductItem extends PureComponent {
  render() {
    const { data } = this.props;
    return (
      <View style={[styles.container, { width: this.props.width }]}>
        <Text numberOfLines={2} style={styles.productName}>
          {data.name}
        </Text>
        <Text numberOfLines={1} style={styles.productCategory}>
          {data.subcategory.name}
        </Text>
        <Text numberOfLines={1} style={styles.productHighestOffer}>
          ${data.highest_offer}
        </Text>
      </View>
    );
  }
}

ProductItem.propTypes = {
  width: PropTypes.number.isRequired,
  data: PropTypes.shape({
    name: PropTypes.string,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }),
    highest_offer: PropTypes.number,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
  }).isRequired,
};

export default ProductItem;
