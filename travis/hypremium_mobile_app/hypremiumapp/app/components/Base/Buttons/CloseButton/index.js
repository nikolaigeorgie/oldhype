import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import CloseButtonView from './Views/CloseButtonView';

class CloseButton extends PureComponent {
  render() {
    return <CloseButtonView toggleModal={this.props.toggleModal} />;
  }
}

CloseButton.propTypes = {
  toggleModal: PropTypes.func.isRequired,
};

export default CloseButton;
