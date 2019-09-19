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
    const { onPressTouchId, topOffsetMiddle, authenticationType } = this.props;
    const touchId = authenticationType !== 'FaceID';
    return (
      <Animated.View
        style={[
          styles.buttonContainer,
          {
            top: topOffsetMiddle.interpolate({
              inputRange: [0, 1],
              outputRange: [MARGIN_TOP_OFFSET, 0],
            }),
          },
        ]}
      >
        <RoundButton
          image={touchId ? Images.touchId : Images.faceId}
          onPress={onPressTouchId}
          backgroundColor={PHONE_COLOR}
          touchId={touchId}
          faceId={!touchId}
        />
      </Animated.View>
    );
  }

  render() {
    const {
      onPressSocialSignInButton,
      topOffsetLeft,
      topOffsetRight,
    } = this.props;

    return (
      <View style={styles.mainContainer}>
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              top: topOffsetLeft.interpolate({
                inputRange: [0, 1],
                outputRange: [MARGIN_TOP_OFFSET, 0],
              }),
            },
          ]}
        >
          <RoundButton
            image={Images.facebookIcon}
            onPress={() => onPressSocialSignInButton('Facebook')}
            backgroundColor={FACEBOOK_COLOR}
          />
        </Animated.View>
        {this.renderTouchId()}
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              top: topOffsetRight.interpolate({
                inputRange: [0, 1],
                outputRange: [MARGIN_TOP_OFFSET, 0],
              }),
            },
          ]}
        >
          <RoundButton
            image={Images.googleIcon}
            onPress={() => onPressSocialSignInButton('Google')}
            backgroundColor={GOOGLE_COLOR}
          />
        </Animated.View>
      </View>
    );
  }
}

SignInButtonsView.propTypes = {
  onPressSocialSignInButton: PropTypes.func.isRequired,
  onPressTouchId: PropTypes.func.isRequired,
  topOffsetLeft: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  topOffsetMiddle: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  topOffsetRight: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  authenticationType: PropTypes.string,
};

SignInButtonsView.defaultProps = {
  authenticationType: null,
};

export default SignInButtonsView;
