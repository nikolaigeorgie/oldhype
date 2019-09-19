import React, { PureComponent } from 'react';
import { Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class TrendingCardHeader extends PureComponent {
  render() {
    const {
      brand: { logo_circle: brandLogoCircle },
      lastSoldPrice,
      name,
    } = this.props;
    return (
      <View style={styles.headerContainer}>
        <View style={styles.leftSide}>
          <View style={styles.brandImageContainer}>
            <Image
              style={styles.brandImage}
              resizeMode="contain"
              source={{ uri: brandLogoCircle }}
            />
          </View>
          <Text style={styles.productTitle} numberOfLines={1}>
            {name}
          </Text>
        </View>
        {lastSoldPrice !== 0 && (
          <View style={styles.rightSide}>
            <View style={styles.priceContainer}>
              <Text style={styles.lastSoldText}>LAST SOLD</Text>
              <Text style={styles.lastSoldPrice}>{`$${lastSoldPrice}`}</Text>
            </View>
          </View>
        )}
      </View>
    );
  }
}

TrendingCardHeader.propTypes = {
  brand: PropTypes.shape({
    logo: PropTypes.string,
  }).isRequired,
  name: PropTypes.string.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
};

export default TrendingCardHeader;
