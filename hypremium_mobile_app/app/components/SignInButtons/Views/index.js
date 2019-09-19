import React, { PureComponent } from 'react';
import { View, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../themes/Images';
import RoundButton from '../../Base/Buttons/RoundButton';
import styles from './styles';

const FACEBOOK_COLOR = '#3c5a99';
const PHONE_COLOR = '#7dbb00';
const GOOGLE_COLOR = '#e74c3c';
const MARGIN_TOP_OFFSET = 500;

class SignInButtonsView extends PureComponent {
  constructor(props) {
    super(props);
    this.renderTouchId = this.renderTouchId.bind(this);
  }

  renderTouchId() {
    const { onPressTouchId, offsetMiddle, authenticationType } = this.props;
    const touchId = authenticationType !== 'FaceID';
    return (
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            left: offsetMiddle.interpolate({
              inputRange: [0, 1],
              outputRange: [MARGIN_TOP_OFFSET, 0],
            }),
          },
        ]}
      >
        <RoundButton
          image={touchId ? Images.touchIdColor : Images.faceIdColor}
          onPress={onPressTouchId}
          backgroundColor={PHONE_COLOR}
          touchId={touchId}
          faceId={!touchId}
        />
      </Animated.View>
    );
  }

  render() {
    const { onPressSocialSignInButton, offsetLeft, offsetRight } = this.props;

    return (
      <View style={styles.mainContainer}>
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              left: offsetLeft.interpolate({
                inputRange: [0, 1],
                outputRange: [MARGIN_TOP_OFFSET, 0],
              }),
            },
          ]}
        >
          <RoundButton
            image={Images.facebookColor}
            onPress={() => onPressSocialSignInButton('Facebook')}
            backgroundColor={FACEBOOK_COLOR}
            isFacebookImage
          />
        </Animated.View>
        {this.renderTouchId()}
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              left: offsetRight.interpolate({
                inputRange: [0, 1],
                outputRange: [MARGIN_TOP_OFFSET, 0],
              }),
            },
          ]}
        >
          <RoundButton
            image={Images.googleColor}
            onPress={() => onPressSocialSignInButton('Google')}
            backgroundColor={GOOGLE_COLOR}
            isGoogleImage
          />
        </Animated.View>
      </View>
    );
  }
}

SignInButtonsView.propTypes = {
  onPressSocialSignInButton: PropTypes.func.isRequired,
  onPressTouchId: PropTypes.func.isRequired,
  offsetLeft: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  offsetMiddle: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  offsetRight: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  authenticationType: PropTypes.string,
};

SignInButtonsView.defaultProps = {
  authenticationType: null,
};

export default SignInButtonsView;
