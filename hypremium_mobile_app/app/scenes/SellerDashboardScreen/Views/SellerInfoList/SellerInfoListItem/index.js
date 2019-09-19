import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import {
  roundToFixed,
  roundToTenthsPlace,
} from '../../../../../lib/utils/NumberFormatter';
import styles from './styles';

const USD = 'usd';
const PERCENT = 'percent';

class SellerInfoListItem extends PureComponent {
  static renderValue(value, type) {
    switch (type) {
      case USD:
        return `$${roundToFixed(value)}`;
      case PERCENT:
        return `${roundToTenthsPlace(value)}%`;
      default:
        return value;
    }
  }

  render() {
    const { title, type, value } = this.props.item;
    return (
      <View style={styles.container}>
        <View style={styles.section}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
            style={styles.title}
          >
            {title}
          </Text>
        </View>
        <View style={[styles.section, { alignItems: 'flex-start' }]}>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.5}
            style={styles.value}
          >
            {SellerInfoListItem.renderValue(value, type)}
          </Text>
        </View>
      </View>
    );
  }
}

SellerInfoListItem.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    type: PropTypes.string.isRequired,
  }).isRequired,
};

export default SellerInfoListItem;
