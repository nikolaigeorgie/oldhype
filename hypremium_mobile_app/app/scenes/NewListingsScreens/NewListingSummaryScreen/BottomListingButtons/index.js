import React, { Component } from 'react';
import PropTypes from 'prop-types';
import BottomListingButtonsView from './Views';

class BottomListingButtons extends Component {
  render() {
    return (
      <BottomListingButtonsView
        // Button props
        toggleModal={this.props.toggleModal}
        accessedFromProfile={this.props.accessedFromProfile}
        saveToDraft={this.props.saveToDraft}
        draftLoading={this.props.draftLoading}
        navigateToItemConfirmation={this.props.navigateToItemConfirmation}
        submitLoading={this.props.submitLoading}
        submitDisabled={this.props.submitDisabled}
        // Offer Button props
        isOffer={this.props.isOffer}
        loading={this.props.loading}
      />
    );
  }
}

BottomListingButtons.propTypes = {
  // button props
  toggleModal: PropTypes.func.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  saveToDraft: PropTypes.func.isRequired,
  draftLoading: PropTypes.bool.isRequired,
  navigateToItemConfirmation: PropTypes.func.isRequired,
  submitLoading: PropTypes.bool.isRequired,
  submitDisabled: PropTypes.bool.isRequired,
  // offer
  isOffer: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default BottomListingButtons;
