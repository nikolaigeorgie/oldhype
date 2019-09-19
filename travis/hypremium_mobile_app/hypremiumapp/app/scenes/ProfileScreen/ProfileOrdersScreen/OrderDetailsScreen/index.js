import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import {
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  Animated,
} from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import styles from './styles';
import { Images, Scaled } from '../../../../themes';
import BottomModalButtons from '../../../../components/Base/Modals/BottomModalButtons';
import BottomModalButton from '../../../../components/Base/Buttons/BottomModalButton';
import OrderStatusBar from './OrderStatusBar';
import { reportError } from '../../../../redux/Errors/actions';
import { getOrderByListing } from '../../../../redux/Shipping/Orders/actions';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader';
import DetailsCard from '../../../../components/DetailsCard';
import { deleteOffer } from '../../../../redux/Inventory/Offers/actions';

const CARD_BOTTOM_START_OFFSET = -80;
const CARD_BOTTOM_END_OFFSET = -10;
const damping = 15;
const stiffness = 105;

class OrderDetailsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      bottomModalIsVisible: false,
      loading: false,
      state: '',
    };
    this.detailsCardBottom = new Animated.Value(CARD_BOTTOM_START_OFFSET);
    this.cancelItem = this.cancelItem.bind(this);
    this.renderBottomModalButtons = this.renderBottomModalButtons.bind(this);
    this.onNavBarPressLeft = this.onNavBarPressLeft.bind(this);
    this.toggleBottomModalVisibility = this.toggleBottomModalVisibility.bind(
      this,
    );
  }

  componentDidMount() {
    setTimeout(() => {
      Animated.spring(this.detailsCardBottom, {
        toValue: CARD_BOTTOM_END_OFFSET,
        stiffness,
        damping,
      }).start();
    }, 350);

    this.fetchListingData();
  }

  onNavBarPressLeft() {
    if (this.props.closeModal) {
      return this.props.closeModal();
    }
    return NavigationActions.pop();
  }

  async fetchListingData() {
    const {
      dispatch,
      data: { listing_id: listingId },
    } = this.props;
    this.setState({ loading: true });
    try {
      const { state } = await dispatch(getOrderByListing(listingId));
      this.setState({ state });
    } catch (err) {
      await dispatch(reportError(err.message));
    }
    this.setState({ loading: false });
  }

  async cancelItem() {
    const { dispatch, data, offers } = this.props;
    if (data.isOffer) {
      try {
        await dispatch(deleteOffer(data.id, offers));
        this.setState({ bottomModalIsVisible: false }, () => {
          NavigationActions.pop();
        });
      } catch (err) {
        await dispatch(reportError(err));
      }
    }
  }

  toggleBottomModalVisibility() {
    this.setState({ bottomModalIsVisible: false });
  }

  renderBottomModalButtons() {
    const BORDER_RADIUS = 10;
    const { state } = this.state;

    return (
      <BottomModalButtons
        isVisible={this.state.bottomModalIsVisible}
        closeModal={this.toggleBottomModalVisibility}
      >
        <BottomModalButton
          backgroundColor="rgba(255, 255, 255, 0.85)"
          marginBottom={0.3}
          borderTopStartRadius={BORDER_RADIUS}
          borderTopEndRadius={BORDER_RADIUS}
          text="Track Shipment"
          disabled={state === 'warehouse_shipped_to_customer'}
        />
        <BottomModalButton
          backgroundColor="rgba(255, 255, 255, 0.85)"
          marginBottom={6}
          borderBottomEndRadius={BORDER_RADIUS}
          borderBottomStartRadius={BORDER_RADIUS}
          disabled={state === 'order_submitted'}
          text="Cancel"
          onPress={this.cancelItem}
        />
        <BottomModalButton
          backgroundColor="#fff"
          borderTopStartRadius={BORDER_RADIUS}
          borderTopEndRadius={BORDER_RADIUS}
          borderBottomEndRadius={BORDER_RADIUS}
          borderBottomStartRadius={BORDER_RADIUS}
          text="Cancel"
          onPress={this.toggleBottomModalVisibility}
        />
      </BottomModalButtons>
    );
  }

  renderOrderStatusBar() {
    if (this.props.data.isOffer) {
      return <View style={styles.contactSpacer} />;
    }

    if (this.state.loading) {
      return (
        <View style={styles.spinningLoader}>
          <SpinningCircleLoader isDark />
        </View>
      );
    }
    return <OrderStatusBar status={this.props.data.state} />;
  }

  render() {
    const { closeModal } = this.props;
    const { data } = this.props;
    const { isOffer } = data;
    const {
      product: { name, photos_thumb: photosThumb },
      size,
    } = isOffer ? data : data.listing;
    const orderNumber = isOffer ? data.id : data.order_number;
    const askingPrice = isOffer
      ? data.charge_amount / 100
      : data.listing.asking_price;

    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {this.renderBottomModalButtons()}
          <SettingsCustomNavBar
            title={isOffer ? 'Offer Details' : 'Order Details'}
            isWhite={false}
            leftImage={closeModal ? Images.closeIcon : Images.backArrowIcon}
            onPressLeft={this.onNavBarPressLeft}
            rightText="•••"
            top={0}
            marginTop={Scaled.navBarOffset}
            onPressRight={() => this.setState({ bottomModalIsVisible: true })}
          />
          <DetailsCard
            name={name}
            size={size}
            price={askingPrice}
            photos={photosThumb}
            isOffer={isOffer}
            isOrderDetails
            orderNumber={orderNumber}
          />
          {this.renderOrderStatusBar()}
          <TouchableOpacity
            style={styles.bottomButton}
            onPress={() =>
              NavigationActions.contactScreen({
                orderNumber: `${orderNumber}`,
              })
            }
          >
            <Text style={styles.contactSupportText}>CONTACT SUPPORT</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }
}

OrderDetailsScreen.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.number,
    state: PropTypes.string,
    listing: PropTypes.shape({
      asking_price: PropTypes.number,
      size: PropTypes.string,
      product: PropTypes.shape({
        name: PropTypes.string,
        photos: PropTypes.arrayOf(PropTypes.string),
      }),
    }),
    order_number: PropTypes.string,
    isOffer: PropTypes.bool,
  }).isRequired,
  closeModal: PropTypes.func,
  dispatch: PropTypes.func.isRequired,
};

OrderDetailsScreen.defaultProps = {
  closeModal: null,
};

const mapStateToProps = state => ({
  offers: state.inventory.offers.buyerOffers.data.results,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OrderDetailsScreen);
