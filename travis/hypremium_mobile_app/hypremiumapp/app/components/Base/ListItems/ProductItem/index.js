import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import styles from './styles';

class ProductItem extends PureComponent {
  render() {
    const { data } = this.props;
    return (
      <View style={styles.wrapper}>
        <View style={styles.productItemContainer}>
          <View style={styles.product}>
            <View style={styles.imageContainer}>
              <Image
                style={styles.image}
                source={{ uri: data.photos_thumb[0] }}
                resizeMode="contain"
              />
            </View>
            <View style={styles.container}>
              <Text style={styles.productName}>{data.name}</Text>
              <Text style={styles.productCategory}>
                {data.subcategory.name}
              </Text>
              <Text style={styles.productHighestOffer}>
                ${data.highest_offer}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }
}

ProductItem.propTypes = {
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
