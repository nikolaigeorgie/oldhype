import React, { PureComponent } from 'react';
import { Animated, View } from 'react-native';
import PropTypes from 'prop-types';
import HorizontalPagingView from '../../../components/Base/Lists/HorizontalPagingView';
import styles from './styles';
import BillingAddressForm from '../../../components/Base/Forms/BillingAddressForm';
import CloseButton from '../../../components/Base/Buttons/CloseButton';
import CreditCardFormWithPlaceholder from './CreditCardFormWithPlaceholder';

class WalletScreenView extends PureComponent {
  render() {
    return (
      <Animated.View
        style={[
          styles.container,
          { transform: [{ translateY: this.props.top }] },
        ]}
        useNativeDriver
      >
        <CloseButton onPress={this.props.goBack} />
        <HorizontalPagingView
          ref={this.props.registerPagingViewRef}
          updateIndex={this.props.updateIndex}
          style={styles.horizontalPagingView}
        >
          <View style={[styles.viewContainer, styles.cardFormContainer]}>
            <CreditCardFormWithPlaceholder
              inputAccessoryOnPress={this.props.inputAccessoryOnPress}
              handleCreditCardUpdate={this.props.handleCreditCardUpdate}
            />
          </View>
          <View style={styles.viewContainer}>
            <BillingAddressForm
              handleBillingAddressUpdate={this.props.handleBillingAddressUpdate}
              inputAccessoryOnPress={this.props.inputAccessoryOnPress}
              savingCardIsLoading={this.props.savingCardIsLoading}
            />
          </View>
        </HorizontalPagingView>
      </Animated.View>
    );
  }
}

WalletScreenView.propTypes = {
  updateIndex: PropTypes.func.isRequired,
  registerPagingViewRef: PropTypes.func.isRequired,
  goBack: PropTypes.func.isRequired,
  top: PropTypes.number.isRequired,
  inputAccessoryOnPress: PropTypes.func.isRequired,
  handleCreditCardUpdate: PropTypes.func.isRequired,
  handleBillingAddressUpdate: PropTypes.func.isRequired,
  savingCardIsLoading: PropTypes.bool.isRequired,
};

export default WalletScreenView;
