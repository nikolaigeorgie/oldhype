import React, { Component } from 'react';
import PropTypes from 'prop-types';
import connect from 'react-redux/es/connect/connect';
import CreditCardFormWithPlaceholderView from './Views';

class CreditCardFormWithPlaceholder extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userEntry: {
        cvc: '',
        expYear: 0,
        expMonth: 0,
        number: '',
        fullName: props.fullName,
      },
    };

    this.handleFieldParamsChange = this.handleFieldParamsChange.bind(this);
  }

  async handleFieldParamsChange(isValid, params) {
    this.setState({ userEntry: params });

    if (isValid) {
      this.props.handleCreditCardUpdate(params);
    }
  }

  render() {
    return (
      <CreditCardFormWithPlaceholderView
        userEntry={this.state.userEntry}
        inputAccessoryOnPress={this.props.inputAccessoryOnPress}
        handleFieldParamsChange={this.handleFieldParamsChange}
      />
    );
  }
}

CreditCardFormWithPlaceholder.propTypes = {
  inputAccessoryOnPress: PropTypes.func.isRequired,
  fullName: PropTypes.string.isRequired,
  handleCreditCardUpdate: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  fullName: state.user.data.fullName,
});

export default connect(
  mapStateToProps,
  null,
)(CreditCardFormWithPlaceholder);
