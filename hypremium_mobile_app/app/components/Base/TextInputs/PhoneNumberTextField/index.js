import React, { PureComponent } from 'react';
import { TextInput } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';

class PhoneNumberTextField extends PureComponent {
  render() {
    return (

      <TextInput
        style={[
          styles.containerView,
          { marginBottom: this.props.marginBottom },
        ]}
        value={this.props.phoneNumber}
        placeholder="Phone Number"
        textAlign="center"
        editable={false}
      />
    );
  }
}

PhoneNumberTextField.propTypes = {
  phoneNumber: PropTypes.string.isRequired,
  marginBottom: PropTypes.number,
};

PhoneNumberTextField.defaultProps = {
  marginBottom: 0,
};

export default PhoneNumberTextField;
