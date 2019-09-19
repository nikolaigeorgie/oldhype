import React, { Component } from 'react';
import PropTypes from 'prop-types';
import DropdownAlert from 'react-native-dropdownalert';
import { connect } from 'react-redux';
import { resetErrors } from '../../redux/Errors/actions';

const parseError = error => {
  if (error && error.response) {
    return error.response.status;
  }

  return error.toString();
};

class ErrorReporter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isVisible: false,
      numOfLines: 0,
    };

    this.handleClose = this.handleClose.bind(this);
    this.handleError = this.handleError.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps !== this.props) {
      if (!this.state.isVisible) {
        this.handleError();
        this.setState(
          { isVisible: true, numOfLines: this.props.errors.length },
          () => {
            this.dropdown.alertWithType('error', 'Error', this.handleError());
            this.props.closeErrors();
          },
        );
      }
    }
  }

  handleClose() {
    this.setState({ isVisible: false });
  }

  handleError() {
    const errorList = this.props.errors.map(error => parseError(error));

    // TODO get proper errors to show up for both cognito and other stuff.
    return [...new Set(errorList)];
  }

  render() {
    return (
      <DropdownAlert
        ref={ref => {
          this.dropdown = ref;
        }}
        onClose={this.handleClose}
        messageNumOfLines={this.state.numOfLines}
      />
    );
  }
}

ErrorReporter.propTypes = {
  errors: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
  ).isRequired,
  closeErrors: PropTypes.func.isRequired,
};

const mapStateToProps = state => ({
  errors: state.errors.errors,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
  closeErrors: () => dispatch(resetErrors()),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ErrorReporter);
