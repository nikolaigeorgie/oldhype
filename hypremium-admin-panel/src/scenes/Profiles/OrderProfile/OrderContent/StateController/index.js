import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import { ConfirmOrder, UpdateState } from './StateViews';
import './index.css';

class StateController extends Component {
  constructor(props) {
    super(props);
    this.state = {
      confirmOrder: false
    };
    this.confirmOrder = this.confirmOrder.bind(this);
    this.renderView = this.renderView.bind(this);
  }

  confirmOrder(confirmOrder) {
    if (this.state.confirmOrder !== confirmOrder) {
      this.setState({ confirmOrder });
    }
    if (confirmOrder === false) {
      this.props.history.push('/orders');
    }
  }

  componentWillUnmount() {
    if (this.state.confirmOrder) {
      this.setState({ confirmOrder: false });
    }
  }

  renderView() {
    if (!this.state.confirmOrder) {
      return (
        <ConfirmOrder confirmOrder={this.confirmOrder} id={this.props.id} />
      );
    }
    switch (this.props.orderState) {
      case 'seller_shipped_to_warehouse':
        return (
          <UpdateState
            id={this.props.id}
            orderId={this.props.orderId}
            eventTypes={{
              accept: 'warehouse_receive',
              reject: 'lost_to_warehouse'
            }}
            messages={{
              accept: 'Are you sure you have received this item?',
              reject: 'Are you sure you want to report this pacakge, as lost?'
            }}
          >
            <p>Shipped to the warehouse.</p>
            <p>Confirm receipt?</p>
          </UpdateState>
        );
      case 'warehouse_received':
        return (
          <UpdateState
            id={this.props.id}
            orderId={this.props.orderId}
            eventTypes={{
              accept: 'warehouse_accept',
              reject: 'warehouse_reject'
            }}
            messages={{
              accept: 'Are you sure you want to authenticate this item?',
              reject: 'Are you sure you want to reject this item?'
            }}
          >
            <p>Please Verify Product</p>
            <p>Authenticity</p>
          </UpdateState>
        );
      case 'warehouse_accepted':
        return (
          <UpdateState
            id={this.props.id}
            orderId={this.props.orderId}
            eventTypes={{
              accept: 'warehouse_ship',
              reject: 'no_event'
            }}
            messages={{
              accept:
                'Cancel, if you have not yet shipped the product to customer.',
              reject: ' no_message'
            }}
          >
            <p>This order has been authenticated.</p>
            <p>Confirm shipment to customer?</p>
          </UpdateState>
        );
      case 'warehouse_rejected':
        return (
          <UpdateState
            id={this.props.id}
            orderId={this.props.orderId}
            eventTypes={{
              accept: 'warehouse_return',
              reject: 'no_event'
            }}
            messages={{
              accept:
                'Cancel, if you have not shipped the product to the seller.',
              reject: 'no_message'
            }}
          >
            <p>This order has been rejected.</p>
            <p>Confirm return to seller?</p>
          </UpdateState>
        );
      default:
        return (
          <UpdateState>
            <p>Current State: </p>
            <div className={'state'}>
              <p>
                {this.props.orderState
                  .split('_')
                  .map(el => el.charAt(0).toUpperCase() + el.slice(1))
                  .join(' ')}
              </p>
            </div>
          </UpdateState>
        );
    }
  }

  render() {
    return (
      <div className={`order-content-item state-controller`}>
        {this.renderView()}
      </div>
    );
  }
}

StateController.propTypes = {
  orderState: PropTypes.string.isRequired
};

export default withRouter(StateController);
