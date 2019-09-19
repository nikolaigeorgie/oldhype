import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import DropdownAlert from 'react-native-dropdownalert';
import AppConfig from '../../config/AppConfig';
import { Scaled } from '../../themes';
import { dismissOverlayErrorReporter } from '../../lib/utils/ErrorHandling/ErrorHandling';

const parseError = error => {
  if (error && error.response) {
    return error.response.status;
  }

  return error.toString();
};

class ErrorReporter extends Component {
  constructor(props) {
    super(props);
    this.handleClose = this.handleClose.bind(this);
  }

  componentDidMount() {
    let { error } = this.props;
    if (this.props.error.message) {
      error = this.props.error.message;
    }

    AppConfig.bugsnag.notify(new Error(error));
    this.dropdown.alertWithType('error', 'Error', error);
  }

  handleClose() {
    dismissOverlayErrorReporter(this.props.componentId);
  }

  render() {
    return (
      <View
        style={{
          backgroundColor: 'transparent',
          height: 1,
          width: Scaled.screen.width,
        }}
      >
        <DropdownAlert
          ref={ref => {
            this.dropdown = ref;
          }}
          tapToCloseEnabled
          panResponderEnabled
          onClose={this.handleClose}
        />
      </View>
    );
  }
}

ErrorReporter.propTypes = {
  error: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default ErrorReporter;
