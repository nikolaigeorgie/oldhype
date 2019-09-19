import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../../themes';
import styles from './styles';

class OfferAcceptCardView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.innerFlex}>
          <Text style={styles.priceText} adjustsFontSizeToFit numberOfLines={1}>
            ${this.props.chargeAmount}
          </Text>
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={this.props.onPressHide}
          >
            <Image
              source={Images.xWithCircle}
              style={styles.image}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={this.props.onPressAccept}
          >
            <Image
              source={Images.checkMarkWithCircle}
              style={styles.image}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

OfferAcceptCardView.propTypes = {
  chargeAmount: PropTypes.number.isRequired,
  onPressHide: PropTypes.func.isRequired,
  onPressAccept: PropTypes.func.isRequired,
};

export default OfferAcceptCardView;
