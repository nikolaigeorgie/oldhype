import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import PriceGraphModalButtonView from './Views';

class PriceGraphModalButton extends PureComponent {
  render() {
    return (
      <PriceGraphModalButtonView
        handleGraphButton={this.props.toggleGraphModal}
      />
    );
  }
}

PriceGraphModalButton.propTypes = {
  toggleGraphModal: PropTypes.func.isRequired,
};

export default PriceGraphModalButton;
