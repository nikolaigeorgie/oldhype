import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import Animation from 'lottie-react-native';
import SellerRegistrationFirst from '../../../assets/Lottie/SellerRegistration1.json';
import SellerRegistrationSecond from '../../../assets/Lottie/SellerRegistration2.json';
import SellerRegistrationThird from '../../../assets/Lottie/SellerRegistration3.json';
import styles from './styles';

const mapPageToAnimation = {
  0: SellerRegistrationFirst,
  1: SellerRegistrationSecond,
  2: SellerRegistrationThird,
};

class SellerRegistrationAnimation extends PureComponent {
  constructor(props) {
    super(props);
    this.progress = new Animated.Value(0);

    this.animate = this.animate.bind(this);
    this.registerClockCheckRef = this.registerClockCheckRef.bind(this);
    this.handleAnimationOnPageChange = this.handleAnimationOnPageChange.bind(
      this,
    );
  }

  componentDidUpdate(prevProps) {
    const { pageNumber, swiperIndex, haveVisited } = this.props;
    if (!prevProps.haveVisited && haveVisited) {
      if (pageNumber === swiperIndex) {
        this.animate();
      }
    }

    if (prevProps.swiperIndex !== swiperIndex) {
      this.handleAnimationOnPageChange();
    }
  }

  handleAnimationOnPageChange() {
    const { pageNumber, swiperIndex } = this.props;

    if (pageNumber === swiperIndex) {
      this.animate();
      return;
    }
    /* Reset page value if it isn't the current page */
    this.progress.setValue(0);
  }

  animate() {
    Animated.timing(this.progress, {
      fromValue: 0,
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start();
  }

  registerClockCheckRef(ref) {
    this.animation = ref;
  }

  render() {
    const { pageNumber } = this.props;

    return (
      <View style={styles.parentContainer}>
        <Animation
          progress={this.progress}
          ref={this.registerClockCheckRef}
          source={mapPageToAnimation[pageNumber]}
          style={styles.animation}
        />
      </View>
    );
  }
}

SellerRegistrationAnimation.propTypes = {
  pageNumber: PropTypes.number.isRequired,
  swiperIndex: PropTypes.number.isRequired,
  haveVisited: PropTypes.bool.isRequired,
};

export default SellerRegistrationAnimation;
