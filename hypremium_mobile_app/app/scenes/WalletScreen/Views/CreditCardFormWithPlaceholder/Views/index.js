import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import CreditCardForm from '../../../../../components/Base/Forms/CreditCardForm';
import Scaled from '../../../../../themes/Scaled';
import PaymentCard from '../../../../../components/Base/ListItems/PaymentCard';
import { getDeviceModel } from '../../../../../lib/utils/DeviceUtils';

class CreditCardFormWithPlaceholderView extends Component {
  render() {
    const device = getDeviceModel();
    return (
      <View style={styles.mainContainer}>
        {device !== 'iPhone SE' && (
          <PaymentCard
            brand="Visa"
            lastFour=""
            cardToken=""
            fullName={this.props.userEntry.fullName}
            expMonth={this.props.userEntry.expMonth}
            expYear={this.props.userEntry.expYear}
            onPress={null}
            number={this.props.userEntry.number}
            isPlaceholder
            top={Scaled.screen.width * 0.08}
          />
        )}
        <CreditCardForm
          handleFieldParamsChange={this.props.handleFieldParamsChange}
          inputAccessoryOnPress={this.props.inputAccessoryOnPress}
        />
      </View>
    );
  }
}

CreditCardFormWithPlaceholderView.propTypes = {
  inputAccessoryOnPress: PropTypes.func.isRequired,
  handleFieldParamsChange: PropTypes.func.isRequired,
  userEntry: PropTypes.shape({
    fullName: PropTypes.string.isRequired,
    expMonth: PropTypes.number.isRequired,
    expYear: PropTypes.number.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
};

export default CreditCardFormWithPlaceholderView;
