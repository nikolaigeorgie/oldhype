import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import Modal from 'react-native-modal';
import styles from './styles';

class BottomPanel extends PureComponent {
  render() {
    const closeModal = !this.props.disableSwipes
      ? this.props.closeModal
      : () => {};
    const borderRadius = this.props.noRounding ? 0 : 20;

    return (
      <Modal
        isVisible={this.props.modalVisibility}
        animationIn="slideInUp"
        animationInTiming={400}
        style={styles.modalContainer}
        animationOut="slideOutDown"
        animationOutTiming={500}
        backdropColor="rgba(0, 0, 0, 0.9)"
        onBackdropPress={this.props.closeModal}
        onSwipe={closeModal}
        swipeDirection={this.props.disableSwipes ? null : 'down'}
        scrollOffset={0}
        onModalShow={this.props.onModalShow}
        onModalHide={this.props.onModalHide}
      >
        <View
          style={[
            styles.modal,
            {
              height: this.props.modalHeight,
              backgroundColor: this.props.backgroundColor,
              paddingTop: this.props.paddingTop,
              borderTopRightRadius: borderRadius,
              borderTopLeftRadius: borderRadius,
            },
          ]}
        >
          {this.props.children}
        </View>
      </Modal>
    );
  }
}

BottomPanel.propTypes = {
  modalVisibility: PropTypes.bool,
  closeModal: PropTypes.func,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  modalHeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  disableSwipes: PropTypes.bool,
  backgroundColor: PropTypes.string,
  paddingTop: PropTypes.number,
  noRounding: PropTypes.bool,
  onModalShow: PropTypes.func,
  onModalHide: PropTypes.func,
};

BottomPanel.defaultProps = {
  modalHeight: '25%',
  modalVisibility: false,
  disableSwipes: false,
  backgroundColor: '#fff',
  paddingTop: 20,
  closeModal: () => {},
  noRounding: false,
  onModalShow: () => {},
  onModalHide: () => {},
};

export default BottomPanel;
