import React, { Component } from 'react';
import { Text, View, Animated } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../../themes';
import styles from './styles';
import { timeSince } from '../../../../../lib/utils/DateFormatter';
import OfferAcceptCard from '../../../Cards/OfferAcceptCard';

class OffersForProductListItemView extends Component {
  render() {
    return (
      <Animated.View
        style={[
          styles.mainContainer,
          {
            opacity: this.props.animated,
            left: this.props.animated.interpolate({
              inputRange: [0, 1],
              outputRange: [Scaled.screen.width * 0.1, 0],
              extrapolate: 'clamp',
            }),
          },
        ]}
      >
        <View style={styles.imageContainer}>
          <View
            style={[
              styles.verticalLine,
              this.props.isLastItem && styles.verticalLineLong,
            ]}
          />
          <Image
            source={{ uri: this.props.brandPhoto }}
            style={styles.brandImage}
            resizeMode="contain"
          />
        </View>
        <View style={styles.rightContainer}>
          <View style={styles.brandAndTimestampContainer}>
            <Text style={styles.productTitleText} numberOfLines={2}>
              {this.props.title}
            </Text>
            <Text style={styles.timestampText}>
              {timeSince(this.props.timestamp)}
            </Text>
          </View>
          <View style={styles.priceAndActionContainer}>
            <OfferAcceptCard
              chargeAmount={this.props.chargeAmount}
              onPressHide={this.props.onPressHide}
              onPressAccept={this.props.onPressAccept}
            />
          </View>
        </View>
      </Animated.View>
    );
  }
}

OffersForProductListItemView.propTypes = {
  brandPhoto: PropTypes.string.isRequired,
  chargeAmount: PropTypes.number.isRequired,
  timestamp: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  isLastItem: PropTypes.bool.isRequired,
  animated: PropTypes.shape({
    _value: PropTypes.number.isRequired,
    interpolate: PropTypes.func.isRequired,
  }).isRequired,
  onPressAccept: PropTypes.func.isRequired,
  onPressHide: PropTypes.func.isRequired,
};

export default OffersForProductListItemView;
