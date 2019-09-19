import React, { Component } from 'react';
import { View } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import PaymentList from '../../../components/Base/Lists/PaymentsList';
import styles from './styles';
import { Images } from '../../../themes';
import CustomNavBar from '../../../components/Base/NavBars/CustomNavBar';

class PayoutAccountSelectionScreen extends Component {
  selectCard(cardToken) {
    NavigationActions.payoutAmountScreen({ baseAmount: this.props.amount });
  }

  render() {
    return (
      <View style={styles.containerView}>
        <CustomNavBar
          title="PAYOUT SELECTION"
          leftImage={Images.backArrowIcon}
          onPressLeft={NavigationActions.pop}
          fontSize={12}
          fontWeight="700"
        />
        <View style={{ flex: 1 }}>
          <PaymentList
            selectCard={cardToken => this.selectCard(cardToken)}
            isSellerPayout
          />
        </View>
      </View>
    );
  }
}

PayoutAccountSelectionScreen.propTypes = {
  amount: PropTypes.number.isRequired,
};

export default PayoutAccountSelectionScreen;
