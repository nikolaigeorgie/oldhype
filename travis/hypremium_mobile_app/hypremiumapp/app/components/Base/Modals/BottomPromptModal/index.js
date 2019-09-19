import React, { Component } from 'react';
import PropTypes from 'prop-types';
import BottomPromptModalView from './Views';
import { feesForListing } from '../../../../lib/utils/ListingUtils';

class BottomPromptModal extends Component {
  render() {
    return (
      <BottomPromptModalView
        bottomModalIsVisible={this.props.bottomModalIsVisible}
        closeModal={this.props.closeModal}
        onPressButton={this.props.onPressButton}
        confirmationView={this.props.confirmationView}
        modalSucceededOperation={this.props.modalSucceededOperation}
        isLoading={this.props.isLoading}
        item={this.props.item}
        offerAmount={this.props.item.charge_amount / 100}
        feesAmount={feesForListing(this.props.item.charge_amount / 100)}
        productTitle={this.props.item.product.name}
        size={this.props.item.size}
      />
    );
  }
}

BottomPromptModal.propTypes = {
  bottomModalIsVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onPressButton: PropTypes.func.isRequired,
  confirmationView: PropTypes.bool.isRequired,
  modalSucceededOperation: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    size: PropTypes.string.isRequired,
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      name: PropTypes.string.isRequired,
    }),
  }).isRequired,
};

export default BottomPromptModal;
