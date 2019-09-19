import React, { PureComponent } from 'react';
import { Animated, TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import { Images } from '../../themes';
import styles from './styles';

const BOUND_ANIMATION_DURATION = 100;

class ProfileTabIcon extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      imageSource: props.tabImage,
    };

    this.scaleX = new Animated.Value(1);
    this.scaleY = new Animated.Value(1);
    this.animateTabIcon = this.animateTabIcon.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    this.setState({ imageSource: nextProps.tabImage });
  }

  hasProfilePic() {
    const avatar = this.state.imageSource;
    return !(
      avatar === {} ||
      avatar === 'http://plachold.it/300x300.png' ||
      avatar === 'data:image/jpeg;base64,'
    );
  }

  processProfileImage() {
    if (this.props.authenticated && this.state.imageSource) {
      return { uri: this.state.imageSource };
    }
    return Images.tabBarAccount;
  }

  animateTabIcon() {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(this.scaleX, {
          toValue: 0.9,
          duration: BOUND_ANIMATION_DURATION,
        }),
        Animated.timing(this.scaleY, {
          toValue: 0.9,
          duration: BOUND_ANIMATION_DURATION,
        }),
      ]),
      Animated.parallel([
        Animated.timing(this.scaleX, {
          toValue: 1,
          duration: BOUND_ANIMATION_DURATION,
        }),
        Animated.timing(this.scaleY, {
          toValue: 1,
          duration: BOUND_ANIMATION_DURATION,
        }),
      ]),
    ]).start();
    this.props.onPress();
  }

  render() {
    const { index, currentIndex } = this.props;
    return (
      <TouchableWithoutFeedback onPress={this.animateTabIcon}>
        <View style={styles.container}>
          <Animated.View
            style={[
              styles.imageContainer,
              {
                transform: [{ scaleX: this.scaleX }, { scaleY: this.scaleY }],
              },
            ]}
          >
            <Image
              style={[
                styles.tabIconStyle,
                { borderWidth: index === currentIndex ? 1 : 0 },
              ]}
              resizeMode="cover"
              source={
                this.hasProfilePic()
                  ? this.processProfileImage()
                  : Images.tabBarAccount
              }
            />
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ProfileTabIcon.propTypes = {
  tabImage: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.object,
    PropTypes.string,
  ]),
  index: PropTypes.number.isRequired,
  currentIndex: PropTypes.number.isRequired,
  authenticated: PropTypes.bool.isRequired,
  onPress: PropTypes.func.isRequired,
};

ProfileTabIcon.defaultProps = {
  tabImage: '',
};

export default ProfileTabIcon;
