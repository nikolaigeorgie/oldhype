import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { updateOrderState } from '../../../../services/shipping/orderProfile/actions';
import './index.css';

const ORDER_SUBMITED = 'order_submitted';
const SELLER_SHIPPED_TO_WAREHOUSE = 'seller_shipped_to_warehouse';

class OrderCancelButton extends Component {
  constructor(props) {
    super(props);
    this.cancelOrder = this.cancelOrder.bind(this);
  }

  cancelOrder() {
    const { id } = this.props;
    const approveCancel = window.confirm(
      'You are about to cancel this order, continue?'
    );
    if (!approveCancel) return;
    this.props.updateOrderState(id, 'charge_invalid');
  }

  render() {
    if (
      this.props.state !== ORDER_SUBMITED &&
      this.props.state !== SELLER_SHIPPED_TO_WAREHOUSE
    ) {
      return null;
    }
    return (
      <div className="cancel-order-wrapper">
        <button onClick={this.cancelOrder} className="cancel-order-button">
          Cancel Order
        </button>
      </div>
    );
  }
}

OrderCancelButton.propTypes = {
  state: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired
};

const mapDispatchToProps = dispatch => ({
  dispatch: dispatch,
  updateOrderState: (id, eventType) => {
    dispatch(updateOrderState(id, eventType));
  }
});

export default connect(
  null,
  mapDispatchToProps
)(OrderCancelButton);
