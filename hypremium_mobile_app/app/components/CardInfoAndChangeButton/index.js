import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { identifyCreditCardByString } from '../../lib/utils/CreditCardIdentification';

const renderPayoutMethod = (brand, lastFour) => (
  <View style={styles.cardAndChangeContainer}>
    <Image
      source={identifyCreditCardByString(brand)}
      style={styles.cardImage}
      resizeMode="contain"
    />
    <Text style={styles.cardTextInfo}> {lastFour}</Text>
  </View>
);

class CardInfoAndChangeButton extends Component {
  renderText() {
    const {
      isInstantPayout,
      payoutIsValid,
      brand,
      lastFour,
      priceAmount,
    } = this.props;
    let text = '';

    if (isInstantPayout && !payoutIsValid && priceAmount > 0.5) {
      text = 'Instant withdrawals up to $9,999';
    } else if (!isInstantPayout && !payoutIsValid && priceAmount > 0.5) {
      text = 'Standard withdrawals up to $3,000';
    } else {
      return renderPayoutMethod(brand, lastFour);
    }

    return (
      <View style={styles.cardAndChangeContainer}>
        <Text style={[styles.cardTextInfo, styles.redText]}>{text}</Text>
      </View>
    );
  }

  render() {
    return (
      <View style={styles.cardAndChangeContainer}>
        {this.renderText()}
        <TouchableOpacity
          onPress={this.props.showModal}
          disabled={this.props.isLoading}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <View style={styles.changeButtonView}>
            <Text style={styles.changeButton}>Change</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

CardInfoAndChangeButton.propTypes = {
  brand: PropTypes.string.isRequired,
  lastFour: PropTypes.string.isRequired,
  showModal: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  isInstantPayout: PropTypes.bool.isRequired,
  payoutIsValid: PropTypes.bool.isRequired,
  priceAmount: PropTypes.number.isRequired,
};

export default CardInfoAndChangeButton;
