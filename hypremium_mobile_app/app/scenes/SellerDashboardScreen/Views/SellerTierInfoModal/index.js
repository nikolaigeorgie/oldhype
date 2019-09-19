import React, { Component } from 'react';
import { Image, TouchableOpacity, Animated } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';
import SellerTierInfoModalTop from './Views/SellerTierInfoModalTop';
import SellerTierInfoModalBottom from './Views/SellerTierInfoModalBottom';

const ANIMATION_COMPLETION_DURATION = 300;
const CARD_ANIMATION_DURATION = 200;

class SellerTierInfoModal extends Component {
  constructor(props) {
    super(props);
    this.opacity = new Animated.Value(0);
    this.topOffset = new Animated.Value(-Scaled.screen.height);
    this.closeModal = this.closeModal.bind(this);
    Navigation.events().bindComponent(this);
  }

  closeModal() {
    Animated.timing(this.topOffset, {
      toValue: Scaled.screen.height,
      useNativeDriver: true,
      duration: CARD_ANIMATION_DURATION,
    }).start();

    setTimeout(() => {
      Animated.timing(this.opacity, {
        toValue: 0,
        useNativeDriver: true,
        duration: CARD_ANIMATION_DURATION,
      }).start();
      this.dismissOverlay();
    }, ANIMATION_COMPLETION_DURATION);
  }

  dismissOverlay() {
    setTimeout(() => {
      Navigation.dismissOverlay(this.props.componentId);
    }, ANIMATION_COMPLETION_DURATION);
  }

  componentDidAppear() {
    Animated.timing(this.opacity, {
      toValue: 1,
      useNativeDriver: true,
      duration: CARD_ANIMATION_DURATION,
    }).start();
    setTimeout(() => {
      Animated.timing(this.topOffset, {
        toValue: Scaled.screen.height * 0.025,
        useNativeDriver: true,
        duration: CARD_ANIMATION_DURATION,
      }).start();
    }, ANIMATION_COMPLETION_DURATION);
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.opacity }]}>
        <Animated.View
          style={[
            styles.modalContainer,
            { transform: [{ translateY: this.topOffset }] },
          ]}
        >
          <TouchableOpacity
            onPress={this.closeModal}
            style={styles.closeIconContainer}
          >
            <Image
              source={Images.darkCloseIcon}
              resizeMode="contain"
              style={styles.closeIcon}
            />
          </TouchableOpacity>
          <SellerTierInfoModalTop />
          <SellerTierInfoModalBottom />
        </Animated.View>
      </Animated.View>
    );
  }
}

SellerTierInfoModal.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default SellerTierInfoModal;
