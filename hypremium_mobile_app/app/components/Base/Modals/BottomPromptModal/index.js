import React, { Component } from 'react';
import PropTypes from 'prop-types';
import BottomPromptModalView from './Views';

class BottomPromptModal extends Component {
  render() {
    return (
      <BottomPromptModalView
        bottomModalIsVisible={this.props.bottomModalIsVisible}
        closeModal={this.props.closeModal}
        onPressButton={this.props.onPressButton}
        confirmationView={this.props.confirmationView}
        modalSucceededOperation={this.props.modalSucceededOperation}
        modalFailedOperation={this.props.modalFailedOperation}
        isLoading={this.props.isLoading}
        item={this.props.item}
        priceAmount={this.props.priceAmount}
        feesAmount={this.props.feesAmount}
        totalAmount={this.props.totalAmount}
        productTitle={this.props.item.product.name}
        size={this.props.item.size}
        operationText={this.props.operationText}
        acceptBlurb={this.props.acceptBlurb}
        rejectBlurb={this.props.rejectBlurb}
        isCheckout={this.props.isCheckout}
        confirmationText={this.props.confirmationText}
        errorStatus={this.props.errorStatus}
        errorButtonOnPress={this.props.errorButtonOnPress}
        errorButtonText={this.props.errorButtonText}
        disableSwipes={this.props.disableSwipes}
        headerText={this.props.headerText}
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
  modalFailedOperation: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    size: PropTypes.string.isRequired,
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      name: PropTypes.string.isRequired,
    }),
  }).isRequired,
  totalAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  priceAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  feesAmount: PropTypes.string.isRequired,
  operationText: PropTypes.string.isRequired,
  acceptBlurb: PropTypes.string.isRequired,
  rejectBlurb: PropTypes.string,
  isCheckout: PropTypes.bool,
  confirmationText: PropTypes.string,
  errorStatus: PropTypes.string,
  errorButtonOnPress: PropTypes.func,
  errorButtonText: PropTypes.string,
  disableSwipes: PropTypes.bool,
  headerText: PropTypes.string,
};

BottomPromptModal.defaultProps = {
  isCheckout: false,
  disableSwipes: false,
  confirmationText: 'Accept',
  errorStatus: 'Something went wrong',
  rejectBlurb: 'Would you like to reject?',
  errorButtonOnPress: () => {},
  errorButtonText: 'Try Again',
  headerText: 'Accept ',
};

export default BottomPromptModal;
