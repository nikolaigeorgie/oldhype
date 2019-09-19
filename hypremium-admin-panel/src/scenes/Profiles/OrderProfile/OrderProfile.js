import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import { connect } from 'react-redux';
import { getOrder } from '../../../services/shipping/orderProfile/actions.js';

import './OrderProfile.css';
import Header from '../../../components/Base/Header';
import OrderContent from './OrderContent';
import ShippingDetails from '../../../components/ShippingDetails/index.js';
import OrderCancelButton from './OrderCancelButton';

class OrderProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      order: props.order
    };
  }

  componentDidMount() {
    this.props.getOrder(this.props.match.params.id);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.order !== null) {
      this.setState({ order: nextProps.order });
    }
  }

  render() {
    const { order } = this.state;
    if (order === null || order === undefined) {
      return null;
    }
    return (
      <div>
        <OrderCancelButton id={order.order_number} state={order.state} />
        <div className={'order-profile'}>
          <Header title={'Order Profile'} />
          {order && <OrderContent order={order} />}
        </div>
        <div className={'order-shipment-info'}>
          {order && order.inbound_shipment !== null && (
            <ShippingDetails
              shipment={order.inbound_shipment}
              title={'Inbound Shipment'}
            />
          )}
          {order && order.outbound_shipment !== null && (
            <ShippingDetails
              shipment={order.outbound_shipment}
              title={'Outbound Shipment'}
            />
          )}
        </div>
      </div>
    );
  }
}

OrderProfile.propTypes = {
  getOrder: PropTypes.func.isRequired,
  order: PropTypes.object
};

const mapStateToProps = state => ({
  order: state.shipping.orderProfile
});

const mapDispatchToProps = dispatch => ({
  getOrder: id => {
    dispatch(getOrder(id));
  }
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(OrderProfile)
);
