import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text, View, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';

export default class AlertModal extends Component {
  constructor(props) {
    super(props);
    this.alertModalButton = this.alertModalButton.bind(this);
    this.footer = this.footer.bind(this);
  }

  alertModalButton(onPress, text) {
    const acceptProps = {
      style: styles.bottomButtons,
      onPress,
    };

    const textProps = {
      style: styles.buttonText,
    };

    const buttonText = <Text {...textProps}>{text}</Text>;
    return <TouchableOpacity {...acceptProps}>{buttonText}</TouchableOpacity>;
  }

  footer(footerProps) {
    const leftButton = this.alertModalButton(
      this.props.onCancel,
      this.props.leftButtonText,
    );
    const rightButton = this.alertModalButton(
      this.props.onAccept,
      this.props.rightButtonText,
    );
    return (
      <View {...footerProps}>
        {!this.props.hideLeftButton && leftButton}
        {rightButton}
      </View>
    );
  }

  render() {
    const footerProps = {
      style: styles.footerButtons,
    };

    const modalProps = {
      animationIn: 'slideInDown',
      style: styles.modalContainer,
      transparent: true,
      isVisible: this.props.isVisible,
    };

    const footer = this.footer(footerProps);

    const viewContainer = (
      <View style={styles.viewContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>{this.props.message}</Text>
        </View>
        {footer}
      </View>
    );
    return <Modal {...modalProps}>{viewContainer}</Modal>;
  }
}

AlertModal.propTypes = {
  onAccept: PropTypes.func,
  onCancel: PropTypes.func,
  message: PropTypes.string,
  isVisible: PropTypes.bool.isRequired,
  leftButtonText: PropTypes.string,
  rightButtonText: PropTypes.string,
  hideLeftButton: PropTypes.bool,
};

AlertModal.defaultProps = {
  onAccept: () => {},
  onCancel: () => {},
  message: '',
  leftButtonText: 'Cancel',
  rightButtonText: 'Confirm',
  hideLeftButton: false,
};
