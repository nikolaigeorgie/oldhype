import React, { PureComponent } from 'react';
import { View } from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import styles from './styles';

class BottomModalButtons extends PureComponent {
  render() {
    return (
      <Modal
        isVisible={this.props.isVisible}
        onBackdropPress={this.props.closeModal}
        animationIn="slideInUp"
        animationInTiming={300}
        backdropColor="rgba(0, 0, 0, 0.5)"
        animationOutTiming={300}
        style={styles.modalContainer}
        animationOut="slideOutDown"
      >
        <View style={styles.childrenContainer}>{this.props.children}</View>
      </Modal>
    );
  }
}

BottomModalButtons.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  closeModal: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default BottomModalButtons;
