import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import CreditCardListSection from './CreditCardListSection/index';

const DELAYED_MODAL_TIMEOUT = 530;

class PayoutCardSelectionModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modalVisibility: props.modalIsVisible,
    };
    this.toggleVisibility = this.toggleVisibility.bind(this);
    this.updateCard = this.updateCard.bind(this);
  }

  toggleVisibility() {
    this.setState(prevState => ({
      modalVisibility: !prevState.modalVisibility,
    }));
    setTimeout(() => {
      this.props.closeModal();
    }, DELAYED_MODAL_TIMEOUT);
  }

  updateCard(card) {
    this.props.onCardPress(card);
    this.toggleVisibility();
  }

  render() {
    return (
      <View style={styles.containerView}>
        <CreditCardListSection
          navBarOnPressLeft={this.toggleVisibility}
          onCardPress={this.updateCard}
          selectedCard={this.props.selectedCard}
          payoutUpdateSuccess={this.props.payoutUpdateSuccess}
        />
      </View>
    );
  }
}

PayoutCardSelectionModal.propTypes = {
  closeModal: PropTypes.func.isRequired,
  modalIsVisible: PropTypes.bool.isRequired,
  onCardPress: PropTypes.func.isRequired,
  selectedCard: PropTypes.shape({
    lastFour: PropTypes.string.isRequired,
    brand: PropTypes.string.isRequired,
    externalAccountId: PropTypes.string.isRequired,
    isInstantPayout: PropTypes.bool.isRequired,
  }),
  payoutUpdateSuccess: PropTypes.func,
};

PayoutCardSelectionModal.defaultProps = {
  selectedCard: {
    lastFour: 'No Payout Options',
    brand: '',
    externalAccountId: '',
    isInstantPayout: false,
  },
  payoutUpdateSuccess: () => {},
};

export default PayoutCardSelectionModal;
