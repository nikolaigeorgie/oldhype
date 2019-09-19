import React, { Component } from 'react';
import PropTypes from 'prop-types';
import BottomPromptModalNewListingView from './Views';
import {
  feesForListing,
  getStripeFlatFee,
  getStripePercentFee,
  sellerShippingFee,
  serviceCharge,
} from '../../../../lib/utils/ListingUtils';
import { roundToFixed } from '../../../../lib/utils/NumberFormatter';

class BottomPromptModalNewListing extends Component {
  render() {
    return (
      <BottomPromptModalNewListingView
        bottomModalIsVisible={this.props.bottomModalIsVisible}
        closeModal={this.props.closeModal}
        onPressButton={this.props.onPressButton}
        modalSucceededOperation={this.props.modalSucceededOperation}
        modalFailedOperation={this.props.modalFailedOperation}
        isLoading={this.props.isLoading}
        productPhoto={this.props.productPhoto}
        priceAmount={this.props.priceAmount}
        productTitle={this.props.productTitle}
        size={this.props.itemSize}
        operationText={this.props.operationText}
        acceptBlurb={this.props.acceptBlurb}
        confirmationText={this.props.confirmationText}
        errorStatus={this.props.errorStatus}
        hypremiumFee={roundToFixed(serviceCharge(this.props.priceAmount))}
        stripeFlatFee={getStripeFlatFee()}
        stripePercentFee={getStripePercentFee()}
        sellerShippingFee={sellerShippingFee()}
        payoutAmount={roundToFixed(
          this.props.priceAmount - feesForListing(this.props.priceAmount),
        )}
      />
    );
  }
}

BottomPromptModalNewListing.propTypes = {
  bottomModalIsVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  onPressButton: PropTypes.func.isRequired,
  modalSucceededOperation: PropTypes.bool.isRequired,
  modalFailedOperation: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  itemSize: PropTypes.string.isRequired,
  productPhoto: PropTypes.string.isRequired,
  productTitle: PropTypes.string.isRequired,
  priceAmount: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
    .isRequired,
  operationText: PropTypes.string.isRequired,
  acceptBlurb: PropTypes.string.isRequired,
  confirmationText: PropTypes.string,
  errorStatus: PropTypes.string,
};

BottomPromptModalNewListing.defaultProps = {
  confirmationText: 'Submit',
  errorStatus: 'Something went wrong',
};

export default BottomPromptModalNewListing;
