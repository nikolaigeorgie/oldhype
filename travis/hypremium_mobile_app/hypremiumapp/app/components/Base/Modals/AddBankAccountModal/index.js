import React, { Component } from 'react';
import { Text, View, TouchableWithoutFeedback, Keyboard } from 'react-native';
import stripe from 'tipsi-stripe';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles';
import MaterialTextField from '../../TextInputs/MaterialTextField';
import BorderedButton from '../../Buttons/BorderedButton/index';
import { addPayoutMethod } from '../../../../redux/User/SellerProfiles/actions';
import AppConfig from '../../../../config/AppConfig';

class AddBankAccountModal extends Component {
  constructor(props) {
    super(props);

    this.state = {
      submitDisabled: true,
      routingNumber: '',
      accountNumber: '',
      isLoading: false,
      errorOccurred: false,
    };

    stripe.setOptions({
      publishableKey: AppConfig.publishableKey,
      merchantId: AppConfig.merchantId,
    });

    this.addBankAccount = this.addBankAccount.bind(this);
  }

  async addBankAccount() {
    const { fullName, sellerProfileID, dispatch } = this.props;
    const params = {
      accountNumber: '000123456789',
      routingNumber: '110000000',
      accountHolderName: fullName,
      countryCode: 'us',
      currency: 'usd',
    };

    try {
      const externalAccountToken = await stripe.createTokenWithBankAccount(
        params,
      );
      await dispatch(
        addPayoutMethod(sellerProfileID, externalAccountToken.tokenId),
      );
      this.props.onPressSubmit();
    } catch (e) {
      this.setState({ errorOccurred: true });
      console.log(e);
    }
  }

  updateValue(stateKey, value) {
    let submitDisabled = true;
    if (
      this.state.accountNumber.length > 5 &&
      this.state.routingNumber.length === 9
    ) {
      submitDisabled = false;
    }

    this.setState({ [stateKey]: value, submitDisabled });
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.mainContainer}>
          <Text style={styles.headerStyle}>Routing Number</Text>
          <MaterialTextField
            placeholder="123456789"
            maxLength={9}
            keyboardType="numeric"
            value={this.state.routingNumber}
            onChangeText={value => this.updateValue('routingNumber', value)}
            autoFocus
          />
          <Text style={styles.headerStyle}>Account Number</Text>
          <MaterialTextField
            placeholder="9945123123"
            maxLength={20}
            keyboardType="numeric"
            value={this.state.accountNumber}
            onChangeText={value => this.updateValue('accountNumber', value)}
          />
          {this.state.errorOccurred && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                There was a problem with your routing or account number.
              </Text>
            </View>
          )}
          <BorderedButton
            buttonStyle={styles.doneButtonStyle}
            textStyle={styles.doneButtonText}
            title="DONE"
            onPress={this.addBankAccount}
            disabled={this.state.submitDisabled}
            isLoading={this.state.isLoading}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

AddBankAccountModal.propTypes = {
  fullName: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  onPressSubmit: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  fullName: state.user.data.fullName,
  sellerProfileID: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddBankAccountModal);
