import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import AlertPopupView from './AlertPopupView';

class AlertPopup extends PureComponent {
  render() {
    return (
      <AlertPopupView
        headerText={this.props.headerText}
        headerSubtitleText={this.props.headerSubtitleText}
        cancelPressed={this.props.cancelPressed}
        confirmPressed={this.props.confirmPressed}
        oneButton={this.props.oneButton}
        hasTextInput={this.props.hasTextInput}
        onChangeText={this.props.onChangeText}
        textInputValue={this.props.textInputValue}
        errorMessage={this.props.errorMessage}
        errorMessageIsVisible={this.props.errorMessageIsVisible}
        displaySuccessAnimation={this.props.displaySuccessAnimation}
        isProfileUpdating={this.props.isProfileUpdating}
      />
    );
  }
}

AlertPopup.propTypes = {
  headerText: PropTypes.string.isRequired,
  headerSubtitleText: PropTypes.string.isRequired,
  errorMessage: PropTypes.string,
  cancelPressed: PropTypes.func.isRequired,
  confirmPressed: PropTypes.func.isRequired,
  oneButton: PropTypes.bool,
  hasTextInput: PropTypes.bool,
  displaySuccessAnimation: PropTypes.bool,
  isProfileUpdating: PropTypes.bool,
  errorMessageIsVisible: PropTypes.bool,
  onChangeText: PropTypes.func,
  textInputValue: PropTypes.string,
};

AlertPopup.defaultProps = {
  oneButton: false,
  hasTextInput: false,
  displaySuccessAnimation: false,
  isProfileUpdating: false,
  errorMessage: 'input incorrect',
  onChangeText: () => {},
  textInputValue: '',
  errorMessageIsVisible: false,
};

export default AlertPopup;
