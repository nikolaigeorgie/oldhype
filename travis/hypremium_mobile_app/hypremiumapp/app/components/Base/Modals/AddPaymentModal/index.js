import React, { PureComponent } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import BottomPanel from '../BottomPanel/index';
import PaymentList from '../../Lists/PaymentsList/index';
import AddNewCard from './AddNewCard/index';

class AddPaymentModal extends PureComponent {
  constructor(props) {
    super(props);
    this.paymentListOffset = new Animated.Value(0);
    this.addPaymentOffset = new Animated.Value(1000);
    this.animateBackToAPaymentList = this.animateBackToAPaymentList.bind(this);
    this.animateToAddPayment = this.animateToAddPayment.bind(this);
  }

  animateToAddPayment() {
    Animated.parallel([
      Animated.spring(this.paymentListOffset, {
        toValue: -1000,
      }),
      Animated.spring(this.addPaymentOffset, {
        toValue: 0,
      }),
    ]).start();
  }

  animateBackToAPaymentList() {
    // TODO: do stuff here for submit and update the AddNewCard methods
    // not to be the same
    Animated.parallel([
      Animated.spring(this.paymentListOffset, {
        toValue: 0,
      }),
      Animated.spring(this.addPaymentOffset, {
        toValue: 1000,
      }),
    ]).start();
  }

  renderPaymentList() {
    return (
      <PaymentList
        offset={this.paymentListOffset}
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
        <AddNewCard
          offset={this.addPaymentOffset}
          animateBackToAPaymentList={this.animateBackToAPaymentList}
          onPressSubmit={this.animateBackToAPaymentList}
        />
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
