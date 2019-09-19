import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import Modal from 'react-native-modal';
import styles from './styles';

class AppleAlertModalView extends PureComponent {
  render() {
    return (
      <Modal
        isVisible={this.props.modalVisibility}
        backdropColor="rgba(0,0,0, 0.9)"
        onBackdropPress={this.props.closeModal}
        onSwipe={this.props.closeModal}
        swipeDirection="down"
        style={styles.modalContainer}
      >
        {this.props.children}
      </Modal>
    );
  }
}

AppleAlertModalView.propTypes = {
  closeModal: PropTypes.func.isRequired,
  modalVisibility: PropTypes.bool.isRequired,
  children: PropTypes.element.isRequired,
};

export default AppleAlertModalView;
