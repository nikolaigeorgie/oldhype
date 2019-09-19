import React, { Component } from 'react';
import { TextInput, View, Text } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class AppleTextInput extends Component {
  constructor() {
    super();
    this.renderMessage = this.renderMessage.bind(this);
  }

  renderMessage() {
    const { errorMessage, errorMessageIsVisible } = this.props;
    return errorMessageIsVisible ? errorMessage : '    ';
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <TextInput
          ref={this.storeRef}
          style={styles.textInput}
          autoFocus
          placeholder={this.props.placeholder}
          value={this.props.value}
          secureTextEntry={this.props.secureTextEntry}
          onChangeText={this.props.onChangeText}
        />
        {this.props.errorMessageIsVisible && (
          <View style={styles.errorViewContainer}>
            <View style={styles.errorView}>
              <Text
                adjustsFontSizeToFit
                numberOfLines={2}
                style={styles.errorText}
              >
                {this.renderMessage()}
              </Text>
            </View>
          </View>
        )}
      </View>
    );
  }
}

AppleTextInput.propTypes = {
  placeholder: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  secureTextEntry: PropTypes.bool,
  onChangeText: PropTypes.func.isRequired,
  errorMessage: PropTypes.string,
  errorMessageIsVisible: PropTypes.bool,
};

AppleTextInput.defaultProps = {
  secureTextEntry: false,
  errorMessageIsVisible: false,
  errorMessage: '',
};

export default AppleTextInput;
