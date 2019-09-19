import React, { Component } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import Images from '../../../../../../../../themes/Images';
import GreenCheckAnimation from '../../../../../../../Lottie/GreenCheckAnimation';

class OrderConfirmedHeader extends Component {
  closeButton() {
    return (
      <TouchableOpacity
        style={styles.closeButton}
        onPress={this.props.dismissOrderDetails}
        hitSlop={{ top: 10, bottom: 10, right: 10, left: 10 }}
      >
        <Image source={Images.xIcon} style={styles.closeButtonImage} />
      </TouchableOpacity>
    );
  }

  renderTitleText() {
    const { order_id: orderId, title, offerSelected } = this.props;
    if (!offerSelected) {
      return `${title} #${orderId} Confirmed`;
    }
    return 'Offer Confirmed';
  }

  renderSubtitleText() {
    if (!this.props.offerSelected) {
      return "We'll send you a confirmation email shortly.";
    }
    return "You'll be notified if a seller accepts your offer.";
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        {this.closeButton()}
        <View style={styles.contentContainer}>
          <View>
            <View style={styles.titleContainer}>
              <GreenCheckAnimation style={styles.checkMarkImage} />
              <Text style={styles.orderHeaderText}>
                {this.renderTitleText()}
              </Text>
            </View>
            <Text
              style={styles.orderFooterText}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.9}
            >
              {this.renderSubtitleText()}
            </Text>
          </View>
        </View>
      </View>
    );
  }
}

OrderConfirmedHeader.propTypes = {
  dismissOrderDetails: PropTypes.func.isRequired,
  order_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
  title: PropTypes.string.isRequired,
  offerSelected: PropTypes.bool.isRequired,
};

export default OrderConfirmedHeader;
