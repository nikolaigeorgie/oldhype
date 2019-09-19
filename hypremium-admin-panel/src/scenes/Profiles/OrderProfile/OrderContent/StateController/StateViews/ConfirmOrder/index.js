import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './index.css';

class ConfirmOrder extends PureComponent {
  render() {
    const { confirmOrder } = this.props;
    return (
      <div className={'confirm-order'}>
        <p>Is this the correct order?</p>
        <p>Order ID: {this.props.id}</p>
        <div className={'button-container'}>
          <button id={'yes'} onClick={() => confirmOrder(true)}>
            Yes
          </button>
          <button id={'no'} onClick={() => confirmOrder(false)}>
            No
          </button>
        </div>
      </div>
    );
  }
}

ConfirmOrder.propTypes = {
  confirmOrder: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
};

export default ConfirmOrder;
