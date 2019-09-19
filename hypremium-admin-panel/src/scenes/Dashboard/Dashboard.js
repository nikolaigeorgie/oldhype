import React, { Component } from 'react';

import { connect } from 'react-redux';
import { getTopViewedProducts } from '../../services/analytics/topViewedProducts/actions.js';
import { getUserTotal } from '../../services/analytics/userTotal/actions.js';
import { getPendingListingTotal } from '../../services/analytics/pendingListingTotal/actions.js';
import { getLiveListingTotal } from '../../services/analytics/liveListingTotal/actions.js';
import { getInboundOrderTotal } from '../../services/analytics/inboundOrderTotal/actions.js';
import { getPendingSellerTotal } from '../../services/analytics/pendingSellerTotal/actions.js';
import { getApprovedSellerTotal } from '../../services/analytics/approvedSellerTotal/actions.js';
import { getInboundShipments } from '../../services/shipping/inbound/actions.js';

import NumberCard from '../../components/Analytics/NumberCard/NumberCard';

import './Dashboard.css';

class Dashboard extends Component {
  constructor(props) {
    super(props);
    this.state = { client: this.props.client };
  }

  componentDidMount() {
    if (this.state.client) {
      this.props.getTopViewedProducts(this.state.client);
    }
    this.props.getUserTotal();
    this.props.getPendingListingTotal();
    this.props.getLiveListingTotal();
    this.props.getInboundOrderTotal();
    this.props.getPendingSellerTotal();
    this.props.getApprovedSellerTotal();
    this.props.getInboundShipments();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.client !== prevState.client) {
      nextProps.getTopViewedProducts(nextProps.client);
      return { client: nextProps.client };
    }
    return null;
  }

  render() {
    return (
      <div className="Dashboard">
        {this.props.userTotal !== null && (
          <NumberCard
            title="TOTAL USERS"
            value={this.props.userTotal}
            entity="USER"
            path="/users?q=&sort_string=&sort_order=&page=0"
          />
        )}

        {this.props.approvedSellerTotal !== null && (
          <NumberCard
            title="TOTAL APPROVED SELLERS"
            value={this.props.approvedSellerTotal}
            entity="SELLER"
            path="/sellers?q=&sort_string=&sort_order=&state=approved&page=0&stripe="
          />
        )}

        {this.props.pendingSellerTotal !== null && (
          <NumberCard
            title="TOTAL PENDING SELLERS"
            value={this.props.pendingSellerTotal}
            entity="SELLER"
            path="/sellers?q=&sort_string=&sort_order=&state=pending&page=0&stripe="
          />
        )}

        {this.props.inboundOrderTotal !== null && (
          <NumberCard
            title="TOTAL INBOUND ORDERS"
            value={this.props.inboundOrderTotal}
            entity="ORDER"
            path="/orders?q=&sort_string=&sort_order=&state=seller_shipped_to_warehouse&page=0"
          />
        )}

        {this.props.liveListingTotal !== null && (
          <NumberCard
            title="TOTAL LIVE LISTINGS"
            value={this.props.liveListingTotal}
            entity="LISTING"
            path="/listings?q=&sort_string=&sort_order=&state=listed&page=0"
          />
        )}

        {this.props.pendingListingTotal !== null && (
          <NumberCard
            title="TOTAL PENDING LISTINGS"
            value={this.props.pendingListingTotal}
            entity="LISTING"
            path="/listings?q=&sort_string=&sort_order=&state=pending&page=0"
          />
        )}
      </div>
    );
  }
}

const mapStateToProps = state => ({
  topViewedProducts: state.analytics.topViewedProducts,
  userTotal: state.analytics.userTotal,
  pendingListingTotal: state.analytics.pendingListingTotal,
  liveListingTotal: state.analytics.liveListingTotal,
  inboundOrderTotal: state.analytics.inboundOrderTotal,
  approvedSellerTotal: state.analytics.approvedSellerTotal,
  pendingSellerTotal: state.analytics.pendingSellerTotal,
  getInboundListings: state.analytics.inbound
});

const mapDispatchToProps = dispatch => ({
  getTopViewedProducts: client => {
    dispatch(getTopViewedProducts(client));
  },
  getUserTotal: () => {
    dispatch(getUserTotal());
  },
  getPendingListingTotal: () => {
    dispatch(getPendingListingTotal());
  },
  getLiveListingTotal: () => {
    dispatch(getLiveListingTotal());
  },
  getInboundOrderTotal: () => {
    dispatch(getInboundOrderTotal());
  },
  getPendingSellerTotal: () => {
    dispatch(getPendingSellerTotal());
  },
  getApprovedSellerTotal: () => {
    dispatch(getApprovedSellerTotal());
  },
  getInboundShipments: () => {
    dispatch(getInboundShipments());
  }
});

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(Dashboard);
