import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GooglePlacesInput from '../../Base/TextInputs/GooglePlacesInput/index';
import Images from '../../../themes/Images';
import BackButton from '../../Base/Buttons/BackButton/index';
import styles from './styles';

class SearchAddressScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.setGoogleAddress = this.setGoogleAddress.bind(this);
    this.registerGoogleInputRef = this.registerGoogleInputRef.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.currentIndex !== this.props.currentIndex) {
      this.focusInput(nextProps.currentIndex);
    }
  }

  focusInput(currentIndex) {
    if (this.props.index === currentIndex) {
      this.googleInput.getWrappedInstance().focusInput();
    }
  }

  setGoogleAddress(userData) {
    if (userData) {
      this.props.animateToAddressForm(userData);
    }
  }

  renderBackButton() {
    if (this.props.isSellerRegistration || !this.props.addressListHidden) {
      return (
        <BackButton
          image={Images.backArrowIcon}
          onPress={this.props.animateBackToAddressList}
        />
      );
    }
    return <View />;
  }

  registerGoogleInputRef(ref) {
    this.googleInput = ref;
  }

  render() {
    const { currentIndex, index } = this.props;
    const isCurrentIndex = currentIndex === index;
    return (
      <Animated.View
        style={[
          styles.addressContainer,
          {
            backgroundColor: this.props.isDark ? 'transparent' : '#fff',
          },
        ]}
      >
        {this.renderBackButton()}
        <LinearGradient
          colors={['rgba(250,250,250,0)', 'rgba(216,216,216,0)']}
          style={styles.lineSeparator}
        />
        <View
          style={[
            styles.googlePlacesInput,
            { marginTop: this.props.marginTop },
          ]}
        >
          <GooglePlacesInput
            setGoogleAddress={this.setGoogleAddress}
            isDark={this.props.isDark}
            autoFocus={isCurrentIndex}
            ref={this.registerGoogleInputRef}
          />
        </View>
      </Animated.View>
    );
  }
}

SearchAddressScreen.propTypes = {
  animateToAddressForm: PropTypes.func.isRequired,
  animateBackToAddressList: PropTypes.func.isRequired,
  isDark: PropTypes.bool,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  isSellerRegistration: PropTypes.bool.isRequired,
  currentIndex: PropTypes.number.isRequired,
  index: PropTypes.number.isRequired,
  addressListHidden: PropTypes.bool.isRequired,
};

SearchAddressScreen.defaultProps = {
  isDark: false,
  marginTop: 0,
};

export default SearchAddressScreen;
