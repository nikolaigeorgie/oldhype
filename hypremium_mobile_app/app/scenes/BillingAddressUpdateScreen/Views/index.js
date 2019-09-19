import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import BillingAddressForm from '../../../components/Base/Forms/BillingAddressForm';
import styles from './styles';
import CloseButton from '../../../components/Base/Buttons/CloseButton';

class BillingAddressUpdateScreenView extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          styles.container,
          { transform: [{ translateY: this.props.top }] },
        ]}
        useNativeDriver
      >
        <CloseButton onPress={this.props.closeLightBox} />
        <BillingAddressForm
          handleBillingAddressUpdate={this.props.handleBillingAddressUpdate}
          inputAccessoryOnPress={this.props.inputAccessoryOnPress}
          savingCardIsLoading={this.props.onPressIsLoading}
        />
      </Animated.View>
    );
  }
}

BillingAddressUpdateScreenView.propTypes = {
  top: PropTypes.number.isRequired,
  closeLightBox: PropTypes.func.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  handleBillingAddressUpdate: PropTypes.func.isRequired,
  onPressIsLoading: PropTypes.bool.isRequired,
};

export default BillingAddressUpdateScreenView;
