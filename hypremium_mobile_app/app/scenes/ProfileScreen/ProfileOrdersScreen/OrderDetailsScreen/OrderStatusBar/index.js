import React, { PureComponent } from 'react';
import { View, Text, Animated } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import OrderStatusItem from '../../../../../components/OrderStatusItem';

const showBlurb = state => {
  switch (state) {
    case 'error':
      return 'This order did not pass our fraud verification, and has been cancelled.';
    case 'order_submitted':
      return 'Your order has been submitted, and we are awaiting seller confirmation.';
    case 'seller_shipped_to_warehouse':
      return 'The seller has shipped the item to our warehouse, and we will authenticate it once received.';
    case 'warehouse_received':
      return "We have received the item at our warehouse, and our reviewing it's authenticity.";
    case 'warehouse_rejected':
      return "Unfortunately, the item was not authentic. We have cancelled the sale, and you will receive a full refund. The seller's account will be marked";
    case 'warehouse_accepted':
      return 'Item has been authenticated! We will be sending it to you shortly.';
    case 'warehouse_shipped_to_seller':
      return "Unfortunately, the item was not authentic. We have cancelled the sale, and you will receive a full refund. The seller's account will be marked";
    case 'package_lost_to_seller':
      return "Unfortunately, the item was not authentic. We have cancelled the sale, and you will receive a full refund. The seller's account will be marked";
    case 'delivered_to_seller':
      return "Unfortunately, the item was not authentic. We have cancelled the sale, and you will receive a full refund. The seller's account will be marked";
    case 'package_lost_to_warehouse':
      return "The package was lost on it's way to us. We are investigating its location.";
    case 'package_lost_to_customer':
      return "The package was lost on it's way to you. We are investigating its location.";
    case 'warehouse_shipped_to_customer':
      return "Your package is on it's way to your doorstep.";
    case 'delivered_to_customer':
      return 'Your package has been delivered.';
    case 'declined_shipment':
      return 'The Seller declined shipping the item. The order has been cancelled, and you will receive a full refund.';
    case 'declined_ownership':
      return 'The Seller declined ownership of the item. The order has been cancelled, and you will receive a full refund.';
    case 'time_out_ownership':
      return 'The seller failed to confirm having the item on hand. The sale has been cancelled, and you will receive a full refund.';
    case 'time_out_shipment':
      return 'The seller failed to confirm shipping the item. The sale has been cancelled, and you will receive a full refund.';
    default:
      return '';
  }
};

class OrderStatusBar extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      error: false,
      orderSubmitted: false,
      sellerShippedToWarehouse: false,
      warehouseReceived: false,
      warehouseRejected: false,
      warehouseAccepted: false,
      warehouseShippedToSeller: false,
      packageLostToSeller: false,
      deliveredToSeller: false,
      packageLostToWarehouse: false,
      packageLostToCustomer: false,
      warehouseShippedToCustomer: false,
      deliveredToCustomer: false,
      declinedShipment: false,
      declinedOwnership: false,
      timedOutOwnership: false,
      timedOutShipment: false,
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
      case 'error':
        this.setState({ error: true });
        break;
      case 'order_submitted':
        this.setState({ orderSubmitted: true });
        break;
      case 'seller_shipped_to_warehouse':
        this.setState({
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'warehouse_received':
        this.setState({
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'warehouse_rejected':
        this.setState({
          warehouseRejected: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'warehouse_accepted':
        this.setState({
          warehouseAccepted: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'warehouse_shipped_to_seller':
        this.setState({
          warehouseShippedToSeller: true,
          warehouseRejected: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'package_lost_to_seller':
        this.setState({
          packageLostToSeller: true,
          warehouseShippedToSeller: true,
          warehouseRejected: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'delivered_to_seller':
        this.setState({
          deliveredToSeller: true,
          warehouseShippedToSeller: true,
          warehouseRejected: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'package_lost_to_warehouse':
        this.setState({
          packageLostToWarehouse: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'package_lost_to_customer':
        this.setState({
          packageLostToCustomer: true,
          warehouseShippedToCustomer: true,
          warehouseAccepted: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'warehouse_shipped_to_customer':
        this.setState({
          warehouseShippedToCustomer: true,
          warehouseAccepted: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'delivered_to_customer':
        this.setState({
          deliveredToCustomer: true,
          warehouseShippedToCustomer: true,
          warehouseAccepted: true,
          warehouseReceived: true,
          sellerShippedToWarehouse: true,
          orderSubmitted: true,
        });
        break;
      case 'declined_shipment':
        this.setState({
          declinedShipment: true,
          orderSubmitted: true,
        });
        break;
      case 'declined_ownership':
        this.setState({
          declinedOwnership: true,
          orderSubmitted: true,
        });
        break;
      case 'time_out_ownership':
        this.setState({
          timedOutOwnership: true,
          orderSubmitted: true,
        });
        break;
      case 'time_out_shipment':
        this.setState({
          timedOutShipment: true,
          orderSubmitted: true,
        });
        break;
      default:
        break;
    }
  }

  setProgressFillTooltip() {
    if (this.state.deliveredToCustomer || this.state.packageLostToCustomer) {
      return '100%';
    } else if (this.state.warehouseShippedToCustomer) {
      return '75%';
    } else if (
      this.state.sellerShippedToWarehouse ||
      this.state.warehouseReceived ||
      this.state.warehouseAccepted ||
      this.state.warehouseRejected ||
      this.state.warehouseShippedToSeller ||
      this.state.packageLostToSeller ||
      this.state.deliveredToSeller ||
      this.state.packageLostToWarehouse
    ) {
      return '50%';
    } else if (
      this.state.timedOutOwnership ||
      this.state.declinedOwnership ||
      this.state.declinedShipment ||
      this.state.timedOutShipment
    ) {
      return '25%';
    } else if (this.state.orderSubmitted) {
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
            isFilled={this.state.orderSubmitted || this.state.error}
            statusText="Purchased"
            failure={this.state.error}
          />
          <OrderStatusItem
            isFilled={
              this.state.timedOutOwnership ||
              this.state.declinedOwnership ||
              this.state.declinedShipment ||
              this.state.timedOutShipment ||
              this.state.sellerShippedToWarehouse
            }
            statusText="Seller Shipped"
            failure={
              this.state.timedOutOwnership ||
              this.state.declinedOwnership ||
              this.state.declinedShipment ||
              this.state.timedOutShipment
            }
          />
          <OrderStatusItem
            isFilled={
              this.state.warehouseAccepted ||
              this.state.warehouseRejected ||
              this.state.warehouseShippedToSeller ||
              this.state.packageLostToSeller ||
              this.state.deliveredToSeller
            }
            statusText="Authenticated"
            failure={
              this.state.warehouseRejected ||
              this.state.warehouseShippedToSeller ||
              this.state.packageLostToSeller ||
              this.state.deliveredToSeller
            }
          />
          <OrderStatusItem
            isFilled={this.state.warehouseShippedToCustomer}
            statusText="In Transit"
          />
          <OrderStatusItem
            isFilled={this.state.deliveredToCustomer}
            statusText="Received"
          />
        </View>
      </View>
    );
  }
}

OrderStatusBar.propTypes = {
  status: PropTypes.string.isRequired,
};

export default OrderStatusBar;
