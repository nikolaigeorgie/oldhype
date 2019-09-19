import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import BottomPanel from '../BottomPanel/index';
import PaymentList from '../../Lists/PaymentsList/index';
import Colors from '../../../../themes/Colors';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class AddPaymentModal extends PureComponent {
  constructor(props) {
    super(props);
    this.animateToAddPayment = this.animateToAddPayment.bind(this);
  }

  animateToAddPayment() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.transparent,
      },
    });
    Navigation.showOverlay({
      component: {
        name: Routes.WalletScreen,
        passProps: {
          callbackForSignUp: this.updateUserCardInfo,
        },
        options: {
          overlay: {
            interceptTouchOutside: true,
          },
        },
      },
    });
  }

  renderPaymentList() {
    return (
      <PaymentList
        selectCard={this.props.selectCard}
        animateToAddPayment={this.animateToAddPayment}
      />
    );
  }

  render() {
    return (
      <BottomPanel
        modalVisibility={this.props.showPaymentFormModal}
        modalHeight="85%"
        closeModal={this.props.closeModal}
      >
        {this.renderPaymentList()}
      </BottomPanel>
    );
  }
}

AddPaymentModal.propTypes = {
  selectCard: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  showPaymentFormModal: PropTypes.bool.isRequired,
};

export default AddPaymentModal;
