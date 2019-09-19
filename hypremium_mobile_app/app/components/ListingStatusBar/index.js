import React, { PureComponent } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import OrderStatusItem from '../OrderStatusItem';

const showBlurb = state => {
  switch (state) {
    case 'app_rejected':
      return "Your item has failed to be approved. If you'd like to try again, please resubmit your listing, or contact support.";
    case 'pending_product':
      return 'We are currently reviewing your product, as well as listing.';
    case 'pending':
      return 'Your listing is in the process of being reviewed.';
    case 'listed':
      return 'Your listing has been approved and is live.';
    case 'held':
      return 'Your listing has been approved and is live.';
    case 'sold':
      return 'Your listing has been sold, and requires you to ship the item to the warehouse.';
    case 'confirmed':
      return 'Awaiting your confirmation on shipping the item to our warehouse.';
    case 'shipped_to_warehouse':
      return 'Your product has shipped, and being evaluated at warehouse.';
    case 'authenticated':
      return 'Congratulations. Your product has been approved.';
    case 'warehouse_rejected':
      return 'Your listing has not passed our authentication process. The sale has been cancelled. We are shipping your item back to you.';
    case 'shipped_to_customer':
      return "Your listing is on it's way to the buyer.";
    case 'shipped_to_seller':
      return "Your item is on it's way back to you.";
    case 'received_by_customer':
      return 'Your product has been delivered.';
    case 'received_by_seller':
      return 'Your product has been delivered at your doorstep.';
    case 'time_out_expired':
      return 'Your listing has been on the store for 3 months, and we have deactivated it.';
    case 'time_out_ownership':
      return 'You have failed to confirm ownership of your listing, the sale has been cancelled, and your account has been marked.';
    case 'time_out_shipment':
      return "You have failed to confirm shipment, and the sale has been cancelled. You've been given a strike. If you believe this to be a mistake, contact support.";
    case 'declined_shipment':
      return 'You have declined shipment, the sale has been cancelled.';
    case 'declined_ownership':
      return 'You have declined ownership of the product, the sale has been cancelled.';
    default:
      return '';
  }
};

class ListingStatusBar extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      appRejected: false,
      pendingProduct: false,
      pending: false,
      listed: false,
      sold: false,
      confirmed: false,
      shippedToWarehouse: false,
      authenticated: false,
      warehouseRejected: false,
      shippedToCustomer: false,
      shippedToSeller: false,
      receivedByCustomer: false,
      receivedBySeller: false,
      timedOutExpired: false,
      timedOutOwnership: false,
      timedOutShipment: false,
      declinedShipment: false,
      declinedOwnership: false,
    };
    this.progress = new Animated.Value(0);
    this.setStatusState = this.setStatusState.bind(this);
  }

  componentWillMount() {
    this.setStatusState(this.props.status);
  }

  componentDidMount() {
    setTimeout(() => {
      Animated.timing(this.progress, {
        toValue: 1,
        duration: 900,
      }).start();
    }, 550);
  }

  setStatusState(state) {
    switch (state) {
      case 'app_rejected':
        this.setState({ appRejected: true });
        break;
      case 'pending_product':
        this.setState({ pendingProduct: true });
        break;
      case 'pending':
        this.setState({ pending: true });
        break;
      case 'listed':
        this.setState({ listed: true, pending: true });
        break;
      case 'held':
        this.setState({ listed: true, pending: true });
        break;
      case 'sold':
        this.setState({ sold: true, pending: true, listed: true });
        break;
      case 'confirmed':
        this.setState({
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'shipped_to_warehouse':
        this.setState({
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'authenticated':
        this.setState({
          authenticated: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'warehouse_rejected':
        this.setState({
          warehouseRejected: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'shipped_to_customer':
        this.setState({
          shippedToCustomer: true,
          authenticated: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'shipped_to_seller':
        this.setState({
          shippedToSeller: true,
          warehouseRejected: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'received_by_customer':
        this.setState({
          receivedByCustomer: true,
          shippedToCustomer: true,
          authenticated: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'received_by_seller':
        this.setState({
          receivedBySeller: true,
          shippedToSeller: true,
          warehouseRejected: true,
          shippedToWarehouse: true,
          confirmed: true,
          sold: true,
          pending: true,
          listed: true,
        });
        break;
      case 'time_out_expired':
        this.setState({ timedOutExpired: true, listed: true, pending: true });
        break;
      case 'time_out_ownership':
        this.setState({
          timedOutOwnership: true,
          sold: true,
          listed: true,
          pending: true,
        });
        break;
      case 'time_out_shipment':
        this.setState({
          timedOutShipment: true,
          confirmed: true,
          sold: true,
          listed: true,
          pending: true,
        });
        break;
      case 'declined_ownership':
        this.setState({
          declinedOwnership: true,
          sold: true,
          listed: true,
          pending: true,
        });
        break;
      case 'declined_shipment':
        this.setState({
          declinedShipment: true,
          confirmed: true,
          sold: true,
          listed: true,
          pending: true,
        });
        break;
      default:
        break;
    }
  }

  setProgressFillTooltip() {
    if (
      this.state.receivedBySeller ||
      this.state.receivedByCustomer ||
      this.state.shippedToCustomer
    ) {
      return '100%';
    } else if (
      this.state.authenticated ||
      this.state.shippedToSeller ||
      this.state.warehouseRejected ||
      this.state.shippedToWarehouse
    ) {
      return '80%';
    } else if (
      this.state.confirmed ||
      this.state.timedOutOwnership ||
      this.state.timedOutShipment ||
      this.state.declinedOwnership ||
      this.state.declinedShipment ||
      this.state.sold
    ) {
      return '60%';
    } else if (this.state.listed) {
      return '20%';
    } else if (this.state.appRejected || this.state.pendingProduct) {
      return '0%';
    }

    return '0%';
  }

  render() {
    const height = this.progress.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', this.setProgressFillTooltip()],
    });
    return (
      <View style={styles.mainContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              {
                height,
              },
              styles.filledProgress,
            ]}
          />
        </View>
        <View style={styles.tooltipContainer}>
          <Animated.View style={[{ height }, styles.tooltipTextContainer]}>
            <Text style={styles.tooltipText}>
              {showBlurb(this.props.status)}
            </Text>
          </Animated.View>
          <Animated.View style={[{ height }, styles.progressTooltip]}>
            <View style={[styles.tooltipEdge, styles.tooltipTop]} />
            <View style={[styles.tooltipEdge, styles.tooltipBottom]} />
          </Animated.View>
        </View>
        <View style={styles.statusView}>
          <OrderStatusItem
            isFilled={this.state.pending || this.state.appRejected}
            statusText="Pending"
            failure={this.state.appRejected}
          />
          <OrderStatusItem
            isFilled={this.state.listed}
            statusText="Live"
            failure={this.state.timedOutExpired}
          />
          <OrderStatusItem isFilled={this.state.sold} statusText="Sold" />
          <OrderStatusItem
            isFilled={
              this.state.confirmed ||
              this.state.shippedToWarehouse ||
              this.state.timedOutShipment ||
              this.state.timedOutOwnership ||
              this.state.declinedShipment ||
              this.state.declinedOwnership
            }
            statusText="Confirmed"
            failure={
              this.state.timedOutShipment ||
              this.state.timedOutOwnership ||
              this.state.declinedShipment ||
              this.state.declinedOwnership
            }
          />
          <OrderStatusItem
            isFilled={
              this.state.authenticated ||
              this.state.shippedToSeller ||
              this.state.shippedToCustomer ||
              this.state.warehouseRejected
            }
            statusText="Authenticated"
            failure={this.state.warehouseRejected}
          />
          <OrderStatusItem
            isFilled={
              this.state.receivedByCustomer || this.state.receivedBySeller
            }
            statusText="Received"
          />
        </View>
      </View>
    );
  }
}

ListingStatusBar.propTypes = {
  status: PropTypes.string.isRequired,
};

export default ListingStatusBar;
