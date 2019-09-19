import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import PropTypes from 'prop-types';
import Images from '../../../../themes/Images';
import {
  identifyCreditCard,
  identifyCreditCardByString,
} from '../../../../lib/utils/CreditCardIdentification';
import styles from './styles';
import placeholderStyles from './placeholderStyles';

class PaymentCard extends Component {
  constructor(props) {
    super(props);
    this.styles = this.props.isPlaceholder ? placeholderStyles : styles;
  }

  showCardNumber() {
    if (this.props.isPlaceholder) {
      return this.props.number;
    }
    return '●●●● ●●●● ●●●● ';
  }

  renderExpiration() {
    if (this.props.isPlaceholder) {
      let expirationValue = '';
      if (this.props.expMonth !== 0) {
        expirationValue += `${this.props.expMonth}`;
      }

      if (this.props.expYear !== 0) {
        expirationValue += `/${this.props.expYear}`;
      }

      return expirationValue;
    }

    return `${this.props.expMonth}/${this.props.expYear.toString().slice(2)}`;
  }

  render() {
    return (
      <View style={{ marginTop: this.props.top }}>
        <LinearGradient
          colors={['rgba(25, 25, 25, 1)', 'rgba(44, 44, 44, 1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0.5 }}
          style={this.styles.mainContainer}
        >
          <Image
            source={
              this.props.isPlaceholder
                ? identifyCreditCard(this.props.number, true)
                : identifyCreditCardByString(this.props.brand, true)
            }
            style={this.styles.brandImage}
            resizeMode="contain"
          />
          <TouchableOpacity
            style={this.styles.cardContainer}
            disabled={this.props.isPlaceholder}
            onPress={() =>
              this.props.onPress(
                this.props.cardToken,
                this.props.lastFour,
                this.props.brand,
                this.props.addressState,
              )
            }
          >
            <View style={this.styles.firstHorizontalSection} />
            <View style={this.styles.secondHorizontalSection}>
              <View style={this.styles.chipContainer}>
                <Image
                  source={Images.creditCardChip}
                  style={this.styles.chipImage}
                  resizeMode="contain"
                />
              </View>
              <View style={this.styles.cardNumberContainer}>
                <Text style={this.styles.cardNumberCircles}>
                  {this.showCardNumber()}
                </Text>
                <Text style={this.styles.lastFourText}>
                  {this.props.lastFour}
                </Text>
              </View>
            </View>
            <View style={this.styles.thirdHorizontalSection}>
              <View style={this.styles.leftSideDetails}>
                <Text style={this.styles.label}>CARD HOLDER</Text>
                <Text style={this.styles.cardInfoText}>
                  {this.props.fullName}
                </Text>
              </View>
              <View style={this.styles.rightSideDetails}>
                <Text style={this.styles.label}>EXPIRES</Text>
                <Text style={this.styles.cardInfoText}>
                  {this.renderExpiration()}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    );
  }
}

PaymentCard.propTypes = {
  brand: PropTypes.string.isRequired,
  lastFour: PropTypes.string.isRequired,
  cardToken: PropTypes.string.isRequired,
  fullName: PropTypes.string.isRequired,
  expMonth: PropTypes.number.isRequired,
  expYear: PropTypes.number.isRequired,
  onPress: PropTypes.func,
  isPlaceholder: PropTypes.bool,
  number: PropTypes.string,
  top: PropTypes.number,
  addressState: PropTypes.string.isRequired,
};

PaymentCard.defaultProps = {
  isPlaceholder: false,
  number: '',
  onPress: () => {},
  top: 0,
};

export default PaymentCard;
