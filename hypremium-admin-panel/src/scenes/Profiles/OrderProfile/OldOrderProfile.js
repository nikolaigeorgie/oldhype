import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter, Link } from 'react-router-dom';

import { connect } from 'react-redux';
import {
  getOrder,
  updateOrderState,
} from '../../../services/shipping/orderProfile/actions.js';

import ARButton from '../../../components/ARButton/ARButton';
import InfoCard from '../../../components/Base/InfoCard/InfoCard';
import InfoTable from '../../../components/Base/InfoTable/InfoTable';
import DarkButton from '../../../components/Base/DarkButton/DarkButton';

import './OrderProfile.css';

class OldOrderProfile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      order: props.order,
    };
  }

  componentDidMount() {
    this.props.getOrder(this.props.match.params.id);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.order !== null) {
      this.setState({ order: nextProps.state });
    }
  }

  orderInfo = () => {
    const info = [
      { key: 'id:', value: this.props.order.id },
      {
        key: 'user_id:',
        value: (
          <Link to={`/users/${this.props.order.user_id}`}>
            {this.props.order.user_id}
          </Link>
        ),
      },
      {
        key: 'stripe_transfer_group_id:',
        value: this.props.order.stripe_transfer_group_id,
      },
      { key: 'stripe_charge_id:', value: this.props.order.stripe_charge_id },
      { key: 'state:', value: this.props.order.state },
    ];
    return <InfoTable id="op-order-info-table" info={info} />;
  };

  inboundShipmentInfo = () => {
    const info = [
      {
        key: 'status:',
        value: this.props.order.inbound_shipment.shippo_status,
      },
      {
        key: 'tracking_number:',
        value: (
          <a href={this.props.order.inbound_shipment.tracking_url_provider}>
            {this.props.order.inbound_shipment.tracking_number}
          </a>
        ),
      },
      {
        key: 'shippo_transaction_id:',
        value: this.props.order.inbound_shipment.shippo_transaction_id,
      },
    ];
    return <InfoTable id="op-inbound-shipment-table" info={info} />;
  };

  receiveOrder = () => {
    if (window.confirm('Are you sure you have received this item?'))
      this.props.updateOrderState(this.props.order.id, 'warehouse_receive');
  };

  sendOrder = eventType => {
    if (window.confirm('Are you sure this item has been sent?'))
      this.props.updateOrderState(this.props.order.id, eventType);
  };

  arButton = () => {
    return (
      <ARButton
        id="op-ar-button"
        onAccept={() => {
          if (
            window.confirm(
              `Are you sure you want to APPROVE order #${this.props.order.id}?`
            )
          )
            this.props.updateOrderState(
              this.props.order.id,
              'warehouse_accept'
            );
        }}
        onReject={() => {
          if (
            window.confirm(
              `Are you sure you want to REJECT ${this.props.order.id}?`
            )
          )
            this.props.updateOrderState(
              this.props.order.id,
              'warehouse_reject'
            );
        }}
      />
    );
  };

  render() {
    if (this.props.order && this.props.order.id !== 0) {
      return (
        <div className="OrderProfile">
          <InfoCard title="Order Details" id="op-order-info">
            {this.orderInfo()}
          </InfoCard>

          {this.props.order.state === 'seller_shipped_to_warehouse' && (
            <InfoCard title="Alert" id="op-alert">
              <p>
                Item has been shipped to warehouse. Confirm receipt of item?
              </p>
              <DarkButton value="Confirm" onClick={this.receiveOrder} />
            </InfoCard>
          )}

          {this.props.order.state === 'warehouse_received' && (
            <InfoCard title="Alert" id="op-alert">
              <p>Item is currently undergoing the vetting process.</p>
              {this.arButton()}
            </InfoCard>
          )}

          {this.props.order.state === 'warehouse_accepted' && (
            <InfoCard title="Alert" id="op-alert">
              <p>
                This item has been authenticated by the warehouse. Confirm
                shipment to customer?
              </p>
              <DarkButton
                value="Confirm"
                onClick={() => {
                  this.sendOrder('warehouse_ship');
                }}
              />
            </InfoCard>
          )}

          {this.props.order.state === 'warehouse_rejected' && (
            <InfoCard title="Alert" id="op-alert">
              <p>
                This item has been rejected by the warehouse. Confirm shipment
                to seller?
              </p>
              <DarkButton
                value="Confirm"
                onClick={() => {
                  this.sendOrder('warehouse_return');
                }}
              />
            </InfoCard>
          )}

          {this.props.order.inbound_shipment &&
            this.props.order.inbound_shipment.shippo_status !== '' && (
              <InfoCard title="Inbound Shipment" id="op-inbound-shipment">
                <img src={this.props.order.inbound_shipment.label_url} alt="" />
                {this.inboundShipmentInfo()}
              </InfoCard>
            )}
        </div>
      );
    }
    return null;
  }
}

OldOrderProfile.propTypes = {
  getOrder: PropTypes.func.isRequired,
  order: PropTypes.object,
};

const mapStateToProps = state => ({
  order: state.shipping.orderProfile,
});

const mapDispatchToProps = dispatch => ({
  getOrder: id => {
    dispatch(getOrder(id));
  },
  updateOrderState: (id, eventType) => {
    dispatch(updateOrderState(id, eventType));
  },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(OldOrderProfile)
);
