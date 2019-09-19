import React, { Component } from 'react';
import { TouchableOpacity, Text, View, Image, Animated } from 'react-native';
import Swipeable from 'react-native-swipeable';
import PropTypes from 'prop-types';
import { identifyCreditCardByString } from '../../../../../lib/utils/CreditCardIdentification';
import Images from '../../../../../themes/Images';
import styles from './styles';
import GreenCheckAnimation from '../../../../Lottie/GreenCheckAnimation';

class CreditCardListItemView extends Component {
  render() {
    return (
      <Swipeable
        autoCloseproductRowContainer
        rightButtons={[
          <TouchableOpacity
            onPress={this.props.handleDeleteCard}
            style={styles.deleteButtonContainer}
          >
            <Animated.View
              style={{
                flex: 1,
                justifyContent: 'center',
                height: this.props.animated.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, this.props.rowHeight],
                  extrapolate: 'clamp',
                }),
                opacity: this.props.animated,
              }}
            >
              <Image source={Images.minus} style={styles.deleteButtonImage} />
            </Animated.View>
          </TouchableOpacity>,
        ]}
        rightButtonWidth={40}
      >
        <Animated.View
          style={[
            styles.containerView,
            {
              height: this.props.animated.interpolate({
                inputRange: [0, 1],
                outputRange: [0, this.props.rowHeight],
                extrapolate: 'clamp',
              }),
              marginBottom: this.props.animated.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 15],
                extrapolate: 'clamp',
              }),
            },
            { opacity: this.props.animated },
          ]}
        >
          <TouchableOpacity
            style={styles.buttonContainer}
            onPress={this.props.creditCardPressed}
          >
            <View style={styles.leftDetails}>
              <Image
                source={identifyCreditCardByString(this.props.brand)}
                style={styles.brandLogo}
                resizeMode="contain"
              />
              <Text style={styles.detailsText}>
                {this.props.brand} *{this.props.lastFour}
              </Text>
            </View>
            {this.props.isSelected && (
              <View style={styles.checkMarkContainer}>
                <GreenCheckAnimation />
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>
      </Swipeable>
    );
  }
}

CreditCardListItemView.propTypes = {
  handleDeleteCard: PropTypes.func.isRequired,
  rowHeight: PropTypes.number.isRequired,
  animated: PropTypes.shape({
    _value: PropTypes.number,
    interpolate: PropTypes.func.isRequired,
  }).isRequired,
  creditCardPressed: PropTypes.func.isRequired,
  brand: PropTypes.string.isRequired,
  lastFour: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
};

export default CreditCardListItemView;
