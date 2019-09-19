import React, { PureComponent } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class OffersHandlerView extends PureComponent {
  render() {
    return this.props.highestOffer ? (
      <View style={styles.mainContainer}>
        <View style={styles.highestOfferContainer}>
          <Text
            style={styles.highestOfferText}
            adjustsFontSizeToFit
            minimumFontScale={0.1}
          >
            Highest Offer{'  '}
          </Text>
          <Text
            style={styles.highestOfferPrice}
            adjustsFontSizeToFit
            minimumFontScale={0.1}
          >{`$${this.props.highestOffer}`}</Text>
        </View>
        <View style={styles.sellNowButtonContainer}>
          <TouchableOpacity onPress={this.props.onPress}>
            <View style={styles.sellNowButton}>
              <Text
                style={styles.sellNowText}
                adjustsFontSizeToFit
                minimumFontScale={0.1}
              >
                VIEW OFFER
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    ) : (
      <View />
    );
  }
}

OffersHandlerView.propTypes = {
  highestOffer: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default OffersHandlerView;
