import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import styles from './styles';
import { Images, Scaled } from '../../../../themes';
import ListingStatusBar from '../../../../components/ListingStatusBar';
import TimerModal from '../../../../components/Base/Modals/TimerModal';
import TimeoutModal from '../../../../components/Base/Modals/TimeoutModal';
import BottomModalButtons from '../../../../components/Base/Modals/BottomModalButtons';
import BottomModalButton from '../../../../components/Base/Buttons/BottomModalButton';
import {
  indexListingsByIds,
  updateListingState,
} from '../../../../redux/Inventory/Listings/actions';
import { reportError } from '../../../../redux/Errors/actions';
import { getOrderByListing } from '../../../../redux/Shipping/Orders/actions';
import { trackScreenView } from '../../../../lib/GoogleAnalytics';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader';
import DetailsCard from '../../../../components/DetailsCard';

const ACTIONS_POP_DELAY = 200;

class NewListingDetailsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      shipmentModalIsVisible: false,
      bottomModalIsVisible: false,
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
      stateChangeLogs: '',
      state: '',
    };

    this.updateListingState = this.updateListingState.bind(this);
    this.renderBottomModalButtons = this.renderBottomModalButtons.bind(this);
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
    this.toggleBottomModalVisibility = this.toggleBottomModalVisibility.bind(
      this,
    );
    this.navBarOnPressLeft = this.navBarOnPressLeft.bind(this);
  }

  componentDidMount() {
    trackScreenView('NewListingDetailsScreen');
    this.updateOrderInformation();
  }

  async getOrder() {
    const {
      dispatch,
      data: { id },
    } = this.props;
    try {
      const order = await dispatch(getOrderByListing(id));
      const {
        label_url: labelUrl,
        tracking_number: trackingNumber,
        tracking_url_provider: trackingUrlProvider,
      } = order.inbound_shipment;
      const { order_number: orderNumber } = order;
      this.setState({
        labelUrl,
        trackingNumber,
        trackingUrlProvider,
        orderNumber,
      });
    } catch (err) {
      reportError(err);
    }
  }

  async updateOrderInformation() {
    const listing = await this.props.dispatch(
      indexListingsByIds(this.props.data.id),
    );

    const { state_change_logs: stateChangeLogs, state } = listing[0];
    this.setState({
      stateChangeLogs,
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
    }, 1000);
  }

  navigateToShipmentInfoView() {
    const { labelUrl, trackingNumber, trackingUrlProvider } = this.state;
    const { id } = this.props.data;

    this.setState({ bottomModalIsVisible: false });
    NavigationActions.shipmentInformation({
      labelUrl,
      trackingNumber,
      trackingUrlProvider,
      id,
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
    this.setState({ showTimeoutModal: false });
    setTimeout(() => {
      if (this.state.deactivated) {
        if (this.props.accessedFromViewListing) {
          NavigationActions.refresh({
            refreshData: true,
            props: this.props,
          });
        }
        NavigationActions.pop({
          refresh: { refreshData: true, props: this.props },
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
    this.setState({ deactivateLoading: true });
    this.setState({ bottomModalIsVisible: false });
    await this.updateListingState('deactivate', 'deactivateLoading', () => {
      this.setState({ deactivated: true });
    });

    if (this.props.accessedFromViewListing) {
      NavigationActions.refresh({
        refreshData: true,
        props: this.props,
      });
      NavigationActions.replace('storeScreen');
      return;
    }
    NavigationActions.pop({
      refresh: { refreshData: true, props: this.props },
    });
  }

  // TODO: When you relist a listing, refresh the listings state in the parent component,
  // so that the data reloads on the current listing details screen
  async relistListing() {
    this.setState({ relistLoading: true });
    await this.updateListingState('list', 'relistLoading');
  }

  toggleBottomModalVisibility() {
    this.setState({ bottomModalIsVisible: true });
  }

  closeModal() {
    this.setState({ shipmentModalIsVisible: false });
  }

  navBarOnPressLeft() {
    NavigationActions.pop({
      refresh: { refreshData: true, props: this.props },
    });
  }

  contactSupport() {
    const { orderNumber } = this.state;
    if (orderNumber) {
      return NavigationActions.contactScreen({ orderNumber: `${orderNumber}` });
    }
    return NavigationActions.contactScreen();
  }

  renderBottomModalButtons() {
    if (this.state.listingDataLoading) return <View />;
    const BORDER_RADIUS = 10;
    const { state } = this.state;

    return (
      <BottomModalButtons
        isVisible={this.state.bottomModalIsVisible}
        closeModal={() => this.setState({ bottomModalIsVisible: false })}
      >
        <BottomModalButton
          backgroundColor="rgba(255, 255, 255, 0.95)"
          marginBottom={Scaled.screen.width * 0.0015}
          borderTopStartRadius={BORDER_RADIUS}
          borderTopEndRadius={BORDER_RADIUS}
          text="View Shipping Label"
          disabled={
            state === 'pending' ||
            state === 'listed' ||
            state === 'app_rejected' ||
            state === 'pending_product' ||
            state === 'time_out_shipment'
          }
          onPress={this.navigateToShipmentInfoView}
        />
        <BottomModalButton
          backgroundColor="rgba(255, 255, 255, 0.95)"
          marginBottom={Scaled.screen.width * 0.002}
          text="Edit Listing"
          disabled={!(state === 'pending' || state === 'listed')}
        />
        <BottomModalButton
          backgroundColor="rgba(255, 255, 255, 0.95)"
          marginBottom={Scaled.screen.width * 0.03}
          borderBottomEndRadius={BORDER_RADIUS}
          borderBottomStartRadius={BORDER_RADIUS}
          disabled={!(state === 'pending' || state === 'listed')}
          text="Deactivate Listing"
          onPress={this.deactivateListing}
        />
        <BottomModalButton
          backgroundColor="#fff"
          borderTopStartRadius={BORDER_RADIUS}
          borderTopEndRadius={BORDER_RADIUS}
          borderBottomEndRadius={BORDER_RADIUS}
          borderBottomStartRadius={BORDER_RADIUS}
          text="Cancel"
          onPress={() => this.setState({ bottomModalIsVisible: false })}
        />
      </BottomModalButtons>
    );
  }
  renderConfirmShipmentModal() {
    if (this.state.listingDataLoading) return <View />;
    const DAYS_UNTIL_EXPIRATION = 2;
    const { stateChangeLogs } = this.state;
    return (
      <TimerModal
        isVisible={this.state.shipmentModalIsVisible}
        closeModal={this.closeModal}
        headerText="Confirm Shipment"
        explanationText="Please confirm having shipped item. The sale will be cancelled otherwise."
        durationLimit={DAYS_UNTIL_EXPIRATION}
        image={Images.truckIcon}
        confirmPressed={this.confirmShipment}
        shippingLabelPressed={this.showShippingInformation}
        confirmIsLoading={this.state.confirmIsLoading}
        stateChangeLogs={stateChangeLogs}
        confirmedHeaderText="Confirmed."
        confirmedExplanationText="We will review your item at our warehouse and notify you once we authenticate it."
        confirmedButtonText="DONE"
        confirmedButtonOnPress={() => {
          this.setState({
            shipmentModalIsVisible: false,
          });
        }}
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

  render() {
    const {
      product: { name, photos_thumb: photosThumb },
      size,
      asking_price: askingPrice,
    } = this.props.data;
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {this.renderConfirmShipmentModal()}
          {this.renderBottomModalButtons()}
          <SettingsCustomNavBar
            top={0}
            marginTop={Scaled.navBarOffset}
            title="Listing Details"
            isWhite={false}
            leftImage={Images.backArrowIcon}
            onPressLeft={this.navBarOnPressLeft}
            rightText="•••"
            onPressRight={this.toggleBottomModalVisibility}
          />
          <DetailsCard
            photos={photosThumb}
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
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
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
};

NewListingDetailsScreen.defaultProps = {
  accessedFromViewListing: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(NewListingDetailsScreen);
