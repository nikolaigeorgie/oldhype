import React, { Component } from 'react';
import { View } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import PaymentList from '../../../components/Base/Lists/PaymentsList';
import styles from './styles';
import { Images } from '../../../themes';
import CustomNavBar from '../../../components/Base/NavBars/CustomNavBar';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';

class PayoutAccountSelectionScreen extends Component {
  constructor(props) {
    super(props);
    this.popBack = this.popBack.bind(this);
    this.selectCard = this.selectCard.bind(this);
  }

  selectCard(cardToken) {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.PayoutAmountScreen,
        passProps: { baseAmount: this.props.amount },
      },
    });
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <View style={styles.containerView}>
        <CustomNavBar
          title="PAYOUT SELECTION"
          leftImage={Images.backArrowIcon}
          onPressLeft={this.popBack}
          fontSize={12}
          fontWeight="700"
        />
        <View style={{ flex: 1 }}>
          <PaymentList selectCard={this.selectCard} isSellerPayout />
        </View>
      </View>
    );
  }
}

PayoutAccountSelectionScreen.propTypes = {
  amount: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default PayoutAccountSelectionScreen;
