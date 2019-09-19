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
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';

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
    this.tempSolutionToThrowError = this.tempSolutionToThrowError.bind(this);
    this.updateAccountValue = this.updateAccountValue.bind(this);
    this.updateRoutingValue = this.updateRoutingValue.bind(this);
  }

  async addBankAccount() {
    const { fullName, sellerProfileID, dispatch } = this.props;
    const params = {
      accountNumber: this.state.accountNumber,
      routingNumber: this.state.routingNumber,
      accountHolderName: fullName,
      countryCode: 'us',
      currency: 'usd',
    };

    try {
      this.setState({ isLoading: true }, this.tempSolutionToThrowError);
      const externalAccountToken = await stripe.createTokenWithBankAccount(
        params,
      );
      await dispatch(
        addPayoutMethod(sellerProfileID, externalAccountToken.tokenId),
      );

      this.setState({ isLoading: false });
      this.props.onPressSubmit();
    } catch (e) {
      this.setState({ errorOccurred: true, isLoading: false });
      console.log(e); // TODO for now cannot catch errors as createTokenWithBankAccount
    }
  }

  tempSolutionToThrowError() {
    setTimeout(() => {
      if (this.state.isLoading) {
        this.setState({ isLoading: false, submitDisabled: false });
        oneButtonAlert(
          'Something went wrong',
          'Please make sure you are entering a valid account and routing number.',
          { text: 'continue' },
        );
      }
    }, 4000);
  }

  updateAccountValue(accountNumber) {
    let submitDisabled = true;
    if (this.state.routingNumber.length === 9 && accountNumber.length > 5) {
      submitDisabled = false;
    }
    this.setState({ accountNumber, submitDisabled });
  }

  updateRoutingValue(routingNumber) {
    let submitDisabled = true;
    if (routingNumber.length === 9 && this.state.accountNumber.length > 5) {
      submitDisabled = false;
    }
    this.setState({ routingNumber, submitDisabled });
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
            onChangeText={this.updateRoutingValue}
            autoFocus
          />
          <Text style={styles.headerStyle}>Account Number</Text>
          <MaterialTextField
            placeholder="9945123123"
            maxLength={20}
            keyboardType="numeric"
            value={this.state.accountNumber}
            onChangeText={this.updateAccountValue}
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
            disabled={this.state.submitDisabled || this.state.isLoading}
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
