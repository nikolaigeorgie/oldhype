import React, { PureComponent } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import AppleTextInput from '../../../TextInputs/AppleTextInput';
import GreenCheckAnimation from '../../../../../components/Lottie/GreenCheckAnimation';
import SimpleLoaderSmall from '../../../../../components/Lottie/SimpleLoaderSmall';

class AlertPopupView extends PureComponent {
  renderButtons() {
    if (this.props.oneButton) {
      return (
        <TouchableOpacity
          style={styles.okButton}
          onPress={this.props.confirmPressed}
        >
          <Text style={styles.okText}>Ok</Text>
        </TouchableOpacity>
      );
    }
    return (
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={this.props.cancelPressed}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={this.props.isProfileUpdating}
          style={styles.confirmButton}
          onPress={this.props.confirmPressed}
        >
          {!this.props.isProfileUpdating && (
            <Text style={styles.confirmText}>Confirm</Text>
          )}
          {this.props.isProfileUpdating && <SimpleLoaderSmall />}
        </TouchableOpacity>
      </View>
    );
  }

  render() {
    const {
      oneButton,
      headerText,
      headerSubtitleText,
      hasTextInput,
      errorMessageIsVisible,
      errorMessage,
    } = this.props;

    return (
      <View
        style={[
          styles.container,
          { height: oneButton ? '17%' : '21.5%' },
          hasTextInput && styles.containsTextInputContainer,
        ]}
      >
        <View style={styles.textContainer}>
          <Text style={styles.header}>{headerText}</Text>
          <Text style={styles.headerSubtitle}>{headerSubtitleText}</Text>
          {hasTextInput && (
            <AppleTextInput
              placeholder="Password"
              value={this.props.textInputValue}
              secureTextEntry
              onChangeText={this.props.onChangeText}
              errorMessageIsVisible={errorMessageIsVisible}
              errorMessage={errorMessage}
            />
          )}
        </View>
        {this.renderButtons()}
      </View>
    );
  }
}

AlertPopupView.propTypes = {
  headerText: PropTypes.string.isRequired,
  headerSubtitleText: PropTypes.string.isRequired,
  cancelPressed: PropTypes.func.isRequired,
  confirmPressed: PropTypes.func.isRequired,
  oneButton: PropTypes.bool.isRequired,
  hasTextInput: PropTypes.bool,
  displaySuccessAnimation: PropTypes.bool,
  isProfileUpdating: PropTypes.bool,
  errorMessageIsVisible: PropTypes.bool,
  onChangeText: PropTypes.func,
  textInputValue: PropTypes.string,
  errorMessage: PropTypes.string,
};

AlertPopupView.defaultProps = {
  hasTextInput: false,
  displaySuccessAnimation: false,
  isProfileUpdating: false,
  errorMessageIsVisible: false,
  onChangeText: () => {},
  textInputValue: '',
  errorMessage: '',
};

export default AlertPopupView;
