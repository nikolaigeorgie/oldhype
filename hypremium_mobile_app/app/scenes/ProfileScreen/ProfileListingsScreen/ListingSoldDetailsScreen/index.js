import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { ActionSheetIOS, InteractionManager } from 'react-native';
import { connect } from 'react-redux';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import ListingSoldDetailsScreenView from './Views';
import {
  hasAuthenticatedListing,
  hasBeenReceivedListing,
  hasShippedListing,
} from '../../../../lib/utils/ListingUtils';
import {
  indexListingsByIds,
  updateListingState,
  createRequiresAttentionListingsPaginator,
  createMyListingsPaginator,
} from '../../../../redux/Inventory/Listings/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { contactSupportWithOrder } from '../../../../lib/utils/supportUtils';

const SOLD_STATES =
  'sold+confirmed+time_out_expired+time_out_ownership+time_out_shipment+app_rejected';

class ListingSoldDetailsScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      // shipment modal logic
      shipmentModalIsVisible: false,
      confirmIsLoading: false,
      loadingShippingInformation: false,
      // timeout modal logic
      deactivateLoading: false,
      relistLoading: false,
      showTimeoutModal: false,
      failedToShip: false,
      orderState: props.data.state,
    };

    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
    this.showActionSheet = this.showActionSheet.bind(this);
    this.viewButtonOnPress = this.viewButtonOnPress.bind(this);
    this.showProgressModal = this.showProgressModal.bind(this);
    // Shipment modal
    this.closeModal = this.closeModal.bind(this);
    this.confirmShipment = this.confirmShipment.bind(this);
    this.updateListingState = this.updateListingState.bind(this);
    this.showShippingInformation = this.showShippingInformation.bind(this);
    this.navigateToShipmentInfoView = this.navigateToShipmentInfoView.bind(
      this,
    );
    // timeout modal
    this.closeTimeoutModal = this.closeTimeoutModal.bind(this);
    this.relistListing = this.relistListing.bind(this);
    this.deactivateListing = this.deactivateListing.bind(this);
    this.paginator = createRequiresAttentionListingsPaginator();
  }

  componentDidMount() {
    trackScreenView('NewListingDetailsScreen');
    this.fetchUpdatedListing();
  }

  async fetchUpdatedListing() {
    const listing = await this.props.dispatch(
      indexListingsByIds(this.props.data.id),
    );
    const { state } = listing[0];

    this.setState({
      state,
      orderState: state,
      shipmentModalIsVisible: state === 'sold',
      showTimeoutModal:
        state === 'time_out_shipment' || state === 'time_out_expired',
      failedToShip: state === 'time_out_shipment',
    });
  }

  showActionSheet() {
    const options = {
      options: ['Contact Support', 'Cancel'],
      cancelButtonIndex: 1,
      title: 'Listing Options',
      tintColor: 'black',
    };

    ActionSheetIOS.showActionSheetWithOptions(options, result => {
      switch (result) {
        case 0:
          contactSupportWithOrder('order', this.props.data.order_number);
          break;
        default:
          break;
      }
    });
  }

  navBarOnPressLeft() {
    Navigation.pop(this.props.componentId, {
      passProps: { refreshData: true, pops: this.props },
    });
  }

  // Shipment modal logic
  closeModal() {
    this.setState({ shipmentModalIsVisible: false });
  }

  confirmShipment() {
    this.updateListingState('ship_to_warehouse', 'confirmIsLoading');
    this.setState({
      confirmIsLoading: false,
      loadingShippingInformation: false,
      orderState: 'shipped_to_warehouse',
    });
  }

  async updateListingState(stateAction, buttonIsLoading, setStateCallback) {
    const { dispatch, data } = this.props;
    this.setState({ [buttonIsLoading]: true });
    try {
      const updatedListing = await dispatch(
        updateListingState(data.id, stateAction),
      );
      this.setState({ [buttonIsLoading]: false }, setStateCallback);
      return updatedListing;
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
      return this.setState({ [buttonIsLoading]: false });
    }
  }

  showShippingInformation() {
    const DISMISS_ANIMATION_DELAY = 300;
    this.setState({ shipmentModalIsVisible: false });
    setTimeout(this.navigateToShipmentInfoView, DISMISS_ANIMATION_DELAY);
  }

  cancelPurchasedListing() {
    // TODO cancel listing here.
    this.setState({ shipmentModalIsVisible: true });
  }

  viewButtonOnPress(hasShipped) {
    const { orderState } = this.state;

    // TODO : add logic for cancel purchased listing
    // if (hasShipped) {
    //   this.cancelPurchasedListing();
    //   return;
    // }

    if (orderState === 'sold') {
      this.setState({
        shipmentModalIsVisible: true,
      });
    } else {
      this.navigateToShipmentInfoView();
    }
  }

  navigateToShipmentInfoView() {
    const { order_number: orderNumber } = this.props.data;
    if (!orderNumber) return;
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ShipmentInformation,
        passProps: {
          orderNumber,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  // timeout modal logic
  closeTimeoutModal() {
    this.setState({ showTimeoutModal: false });
    if (this.state.deactivated || this.state.relistedListing) {
      InteractionManager.runAfterInteractions(async () => {
        if (this.state.relistedListing) {
          const myListings = createMyListingsPaginator();
          await this.props.dispatch(
            myListings.reset({
              id: this.props.sellerId,
              states: SOLD_STATES,
              sort_order: this.props.sortorder,
              sort_string: this.props.sortstring,
            }),
          );
        }
        await this.props.dispatch(
          this.paginator.reset({
            id: this.props.sellerId,
            states: SOLD_STATES,
            sort_order: this.props.sortorder,
            sort_string: this.props.sortstring,
          }),
        );
        await Navigation.pop(this.props.componentId, {
          passProps: { refreshData: true, pops: this.props },
        });
      });
    }
  }

  async deactivateListing() {
    await this.updateListingState('deactivate', 'deactivateLoading', () => {
      this.setState({ deactivated: true });
    });
  }

  async relistListing() {
    await this.updateListingState('list', 'relistLoading', () => {
      this.setState({ relistedListing: true });
    });
  }

  showProgressModal() {
    Navigation.showModal({
      stack: {
        children: [
          {
            component: {
              name: Routes.ListingProgressScreen,
              passProps: {
                status: this.state.state,
                componentId: this.props.componentId,
              },
              options: {},
            },
          },
        ],
      },
    });
  }

  render() {
    return (
      <ListingSoldDetailsScreenView
        navBarOnPressLeft={this.navBarOnPressLeft}
        email={this.props.email}
        title={this.props.data.product.name}
        orderNumber={this.props.data.order_number}
        price={this.props.data.asking_price}
        size={this.props.data.size}
        photos={this.props.data.product.photos_thumb}
        hasShipped={hasShippedListing(this.state.orderState)}
        hasAuthenticated={hasAuthenticatedListing(this.state.orderState)}
        hasDelivered={hasBeenReceivedListing(this.state.orderState)}
        showActionSheet={this.showActionSheet}
        viewButtonOnPress={this.viewButtonOnPress}
        showProgressModal={this.showProgressModal}
        // shipping modal props
        shipmentModalIsVisible={this.state.shipmentModalIsVisible}
        confirmIsLoading={this.state.confirmIsLoading}
        loadingShippingInformation={this.state.loadingShippingInformation}
        showShippingInformation={this.showShippingInformation}
        closeModal={this.closeModal}
        confirmShipment={this.confirmShipment}
        // timeout modal
        actionDeadline={this.props.data.action_deadline}
        closeTimeoutModal={this.closeTimeoutModal}
        deactivateListing={this.deactivateListing}
        relistListing={this.relistListing}
        relistLoading={this.state.relistLoading}
        deactivateLoading={this.state.deactivateLoading}
        showTimeoutModal={this.state.showTimeoutModal}
        failedToShip={this.state.failedToShip}
        status={this.state.orderState}
        componentId={this.props.componentId}
      />
    );
  }
}

ListingSoldDetailsScreen.propTypes = {
  sortstring: PropTypes.string.isRequired,
  sortorder: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
    state: PropTypes.string.isRequired,
    action_deadline: PropTypes.string.isRequired,
    asking_price: PropTypes.number.isRequired,
    order_number: PropTypes.string.isRequired,
    size: PropTypes.string.isRequired,
    product: PropTypes.shape({
      name: PropTypes.string.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }).isRequired,
  }).isRequired,
};

const mapStateToProps = state => ({
  email: state.user.data.email,
  sortstring: state.inventory.listings.sellerProfile.sortstring,
  sortorder: state.inventory.listings.sellerProfile.sortorder,
  sellerId: state.user.sellerProfile.id,
});

export default connect(
  mapStateToProps,
  null,
)(ListingSoldDetailsScreen);
