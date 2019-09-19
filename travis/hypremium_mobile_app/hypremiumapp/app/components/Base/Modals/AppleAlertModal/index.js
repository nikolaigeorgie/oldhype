import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import AppleAlertModalView from './AppleAlertModalView';

class AppleAlertModal extends PureComponent {
  render() {
    return (
      <AppleAlertModalView
        modalVisibility={this.props.modalVisibility}
        closeModal={this.props.closeModal}
      >
        {this.props.children}
      </AppleAlertModalView>
    );
  }
}

AppleAlertModal.propTypes = {
  closeModal: PropTypes.func.isRequired,
  modalVisibility: PropTypes.bool.isRequired,
  children: PropTypes.element.isRequired,
};

export default AppleAlertModal;
