import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  ActionSheetIOS,
} from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import Intercom from 'react-native-intercom';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import { Images, Scaled } from '../../../../themes';
import ListingStatusBar from '../../../../components/ListingStatusBar';
import TimerModal from '../../../../components/Base/Modals/TimerModal';
import TimeoutModal from '../../../../components/Base/Modals/TimeoutModal';
import {
  createMyListingsPaginator,
  indexListingsByIds,
  updateListingState,
} from '../../../../redux/Inventory/Listings/actions';
import { reportError } from '../../../../lib/utils/ErrorHandling/ErrorHandling';
import { getInboundShipmentFrom } from '../../../../redux/Shipping/InboundShipments/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader';
import DetailsCard from '../../../../components/DetailsCard';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';
import { snakeCaseToCamelCase } from '../../../../lib/AmplifyUtils/filters';
import { contactSupportWithOrder } from '../../../../lib/utils/supportUtils';
import { LIVE_STATES } from '../../../../lib/utils/ListingUtils';
import styles from './styles';

const ACTIONS_POP_DELAY = 200;
const NAV_TOP_OFFSET = ifIphoneX(0, Scaled.screen.width * 0.03);

class NewListingDetailsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      shipmentModalIsVisible: false,
      confirmIsLoading: false,
      showTimeoutModal: false,
      relistLoading: false,
      deactivateLoading: false,
      listingDataLoading: true,
      deactivated: false,
      failedToShip: false,
      labelUrl: '',
      trackingNumber: '',
      trackingUrlProvider: '',
      orderNumber: null,
      loadingShippingInformation: true,
      state: '',
    };
    this.updateListingState = this.updateListingState.bind(this);
    this.showActionSheetButtons = this.showActionSheetButtons.bind(this);
    this.navigateToShipmentInfoView = this.navigateToShipmentInfoView.bind(
      this,
    );
    this.showShippingInformation = this.showShippingInformation.bind(this);
    this.confirmShipment = this.confirmShipment.bind(this);
    this.deactivateListing = this.deactivateListing.bind(this);
    this.relistListing = this.relistListing.bind(this);
    this.contactSupport = this.contactSupport.bind(this);
    this.closeTimeoutModal = this.closeTimeoutModal.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
    this.handleConfirm = this.handleConfirm.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingDetailsScreen');
    this.updateOrderInformation();
  }

  async getOrder() {
    const {
      dispatch,
      data: { order_number: orderNumber },
    } = this.props;
    try {
      const shippingInfo = await dispatch(getInboundShipmentFrom(orderNumber));
      const {
        label_url: labelUrl,
        tracking_number: trackingNumber,
        tracking_url_provider: trackingUrlProvider,
      } = shippingInfo;
      this.setState({
        labelUrl,
        trackingNumber,
        trackingUrlProvider,
        orderNumber,
      });
    } catch (err) {
      const message = reportError(err);
      oneButtonAlert('', message, { text: 'continue' });
    }
  }

  async updateOrderInformation() {
    const MODAL_DELAY = 1000;
    const listing = await this.props.dispatch(
      indexListingsByIds(this.props.data.id),
    );

    const { state_change_logs: stateChangeLogs, state } = listing[0];
    this.setState({
      listingDataLoading: false,
      state,
    });

    const soldChangeLogs = stateChangeLogs.filter(
      stateFromLogs => stateFromLogs.To === 'sold',
    );

    if (soldChangeLogs.length > 0) {
      this.getOrder();
    }
    setTimeout(() => {
      this.setState({
        shipmentModalIsVisible: state === 'sold',
        showTimeoutModal:
          state === 'time_out_shipment' || state === 'time_out_expired',
        failedToShip: state === 'time_out_shipment',
      });
    }, MODAL_DELAY);
  }

  navigateToShipmentInfoView() {
    const { labelUrl, trackingNumber, trackingUrlProvider } = this.state;
    const { order_number: orderNumber } = this.props.data;

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ShipmentInformation,
        passProps: {
          labelUrl,
          trackingNumber,
          trackingUrlProvider,
          orderNumber,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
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
      dispatch(reportError(err));
      return this.setState({ [buttonIsLoading]: false });
    }
  }

  showShippingInformation() {
    const DISMISS_ANIMATION_DELAY = 300;
    this.setState({ shipmentModalIsVisible: false });
    setTimeout(this.navigateToShipmentInfoView, DISMISS_ANIMATION_DELAY);
  }

  confirmShipment() {
    this.updateListingState('ship_to_warehouse', 'confirmIsLoading');
    this.setState({
      confirmIsLoading: false,
      loadingShippingInformation: false,
    });
  }

  closeTimeoutModal() {
    setTimeout(() => {
      if (this.state.deactivated) {
        Navigation.pop(this.props.componentId, {
          passProps: { refreshData: true, pops: this.props },
        });
      }
    }, ACTIONS_POP_DELAY);
  }

  showTimeoutModal() {
    return (
      <TimeoutModal
        isVisible={this.state.showTimeoutModal}
        closeModal={this.closeTimeoutModal}
        relistPressed={this.relistListing}
        deactivatePressed={this.deactivateListing}
        relistLoading={this.state.relistLoading}
        deactivateLoading={this.state.deactivateLoading}
        failedToShip={this.state.failedToShip}
      />
    );
  }

  async deactivateListing() {
    const actionToDeactivateListing =
      this.props.data.state === 'pending_product' ? 'draft' : 'deactivate';
    await this.updateListingState(
      actionToDeactivateListing,
      'deactivateLoading',
      () => {
        this.setState({ deactivated: true });
      },
    );

    this.paginator = createMyListingsPaginator();
    await this.props.dispatch(
      this.paginator.reset({
        id: this.props.sellerId,
        states: LIVE_STATES,
        sort_order: this.props.sortorder,
        sort_string: this.props.sortstring,
      }),
    );
    if (this.props.accessedFromViewListing) {
      Navigation.popToRoot(this.props.componentId, {
        passProps: { refreshData: true, pops: this.props },
      });
    } else {
      Navigation.pop(this.props.componentId, {
        passProps: { refreshData: true, pops: this.props },
      });
    }
  }

  relistListing() {
    this.setState({ relistLoading: true });
    this.updateListingState('list', 'relistLoading');
  }

  closeModal() {
    this.setState({ shipmentModalIsVisible: false });
  }

  navBarOnPressLeft() {
    Navigation.pop(this.props.componentId, {
      passProps: { refreshData: true, pops: this.props },
    });
  }

  contactSupport() {
    const { orderNumber } = this.state;
    if (orderNumber) {
      return contactSupportWithOrder('order', orderNumber);
    }
    return Intercom.displayConversationsList();
  }

  showActionSheetButtons() {
    if (this.state.listingDataLoading) return;
    const { state } = this.state;

    const options = {
      options: ['Edit Listing', 'Deactivate Listing', 'Cancel'],
      cancelButtonIndex: 2,
      destructiveButtonIndex: 1,
      title: 'Listing Options',
      tintColor: 'black',
    };

    ActionSheetIOS.showActionSheetWithOptions(options, result => {
      switch (result) {
        case 0:
          if (
            state === 'pending' ||
            state === 'listed' ||
            state === 'pending_product'
          ) {
            const convertedObject = snakeCaseToCamelCase(this.props.data);
            return Navigation.push(this.props.componentId, {
              component: {
                name: Routes.NewSellItemPricePickerScreen,
                passProps: {
                  newListing: convertedObject,
                  product: convertedObject.product,
                  accessedFromProfile: true,
                  listingDetailsInProfile: this.props.profileListingsScreen,
                },
                options: {
                  bottomTabs: { visible: false },
                },
              },
            });
          }
          oneButtonAlert('Sorry', 'only active listings can be edited', {
            text: 'continue',
          });
          break;
        case 1:
          if (state === 'listed' || state === 'pending_product') {
            this.deactivateListing();
            break;
          }
          oneButtonAlert('Sorry', 'sold listings cannot be deactivated', {
            text: 'continue',
          });
          break;
        default:
          break;
      }
    });
  }

  renderConfirmShipmentModal() {
    if (this.state.listingDataLoading) return <View />;
    return (
      <TimerModal
        actionDeadline={this.props.data.action_deadline}
        isVisible={this.state.shipmentModalIsVisible}
        closeModal={this.closeModal}
        headerText="Confirm Shipment"
        explanationText="Please confirm having shipped item. The sale will be cancelled otherwise."
        image={Images.truckIcon}
        confirmPressed={this.confirmShipment}
        shippingLabelPressed={this.showShippingInformation}
        confirmIsLoading={this.state.confirmIsLoading}
        confirmedHeaderText="Confirmed."
        confirmedExplanationText="We will review your item at our warehouse and notify you once we authenticate it."
        confirmedButtonText="DONE"
        confirmedButtonOnPress={this.handleConfirm}
        loadingInformation={this.state.loadingShippingInformation}
      />
    );
  }

  renderListingBar() {
    if (this.state.listingDataLoading) {
      return (
        <View style={styles.spinningLoader}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return (
      <ListingStatusBar
        loading={this.state.listingDataLoading}
        status={this.state.state}
      />
    );
  }

  handleConfirm() {
    this.setState({
      shipmentModalIsVisible: false,
    });
  }

  render() {
    const {
      product: { name, photos },
      size,
      asking_price: askingPrice,
    } = this.props.data;
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <SettingsCustomNavBar
            isPushingContentDown
            topOffset={NAV_TOP_OFFSET}
            title="Listing Details"
            isWhite={false}
            leftImage={Images.backArrowIcon}
            onPressLeft={this.navBarOnPressLeft}
            rightText="•••"
            accessedFromViewListing={this.props.accessedFromViewListing}
            onPressRight={this.showActionSheetButtons}
          />
          {this.renderConfirmShipmentModal()}
          <DetailsCard
            photos={photos}
            name={name}
            size={size}
            price={askingPrice}
            isOffer={false}
          />
          {this.renderListingBar()}
          <TouchableOpacity
            style={styles.bottomButton}
            onPress={this.contactSupport}
          >
            <Text style={styles.contactSupportText}>CONTACT SUPPORT</Text>
          </TouchableOpacity>
        </ScrollView>
        {this.showTimeoutModal()}
      </View>
    );
  }
}

NewListingDetailsScreen.propTypes = {
  profileListingsScreen: PropTypes.string,
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
    order_number: PropTypes.string,
    action_deadline: PropTypes.string.isRequired,
    asking_price: PropTypes.number,
    order_id: PropTypes.number,
    size: PropTypes.string,
    state: PropTypes.string,
    product: PropTypes.shape({
      name: PropTypes.string,
      photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    }),
    state_change_logs: PropTypes.arrayOf(
      PropTypes.shape({
        UpdatedAt: PropTypes.string.isRequired,
        From: PropTypes.string.isRequired,
        To: PropTypes.string.isRequired,
      }).isRequired,
    ),
  }).isRequired,
  dispatch: PropTypes.func.isRequired,
  accessedFromViewListing: PropTypes.bool,
  componentId: PropTypes.string.isRequired,
  sortstring: PropTypes.string.isRequired,
  sortorder: PropTypes.string.isRequired,
  sellerId: PropTypes.number.isRequired,
};

NewListingDetailsScreen.defaultProps = {
  accessedFromViewListing: false,
  profileListingsScreen: '',
};

const mapStateToProps = state => ({
  sortstring: state.inventory.listings.sellerProfile.sortstring,
  sortorder: state.inventory.listings.sellerProfile.sortorder,
  sellerId: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NewListingDetailsScreen);
