import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Text, ScrollView, ActionSheetIOS } from 'react-native';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';
import styles from './styles';
import { Images, Scaled } from '../../../../themes';
import DetailsCard from '../../../../components/DetailsCard';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { contactSupportWithOrder } from '../../../../lib/utils/supportUtils';
import HorizontalThreePointProgress from '../../../../components/HorizontalThreePointProgress';
import {
  hasAuthenticatedOrder,
  hasBeenReceivedOrder,
  hasShippedOrder,
  orderShipmentFailed,
  orderAuthenticationFailed,
  orderDeliveryFailed,
} from '../../../../lib/utils/OrderUtils';
import FloatingRoundedButton from '../../../../components/Base/Buttons/FloatingRoundedButton';
import Divider from '../../../../components/Base/Views/Divider';
import ShippedToContainer from '../../../../components/ShippedToContainer';
import {
  formatAddressLineOne,
  formatAddressLineTwo,
} from '../../../../lib/utils/AddressUtils';
import PricingBreakdownOrdersView from '../../../../components/Base/Text/PricingBreakdownOrdersView';
import { buyerShippingFee } from '../../../../lib/utils/ListingUtils';
import { oneButtonAlert } from '../../../../lib/utils/AlertUtils';

const NAV_TOP_OFFSET = ifIphoneX(0) || Scaled.screen.width * 0.03;
const statusBlurb = (state, email) => {
  if (state === 'error') {
    return (
      <View>
        <Text style={styles.emailLabel}>
          This order did not pass our transaction review.
        </Text>
        <Text style={styles.emailText}>It has been cancelled.</Text>
      </View>
    );
  }

  return (
    <View>
      <Text style={styles.emailLabel}>Order confirmation sent to</Text>
      <Text style={styles.emailText}>{email}</Text>
    </View>
  );
};

class OrderDetailsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.showActionSheetButtons = this.showActionSheetButtons.bind(this);
    this.onNavBarPressLeft = this.onNavBarPressLeft.bind(this);
    this.showProgressModal = this.showProgressModal.bind(this);
  }

  onNavBarPressLeft() {
    if (this.props.closeModal) {
      return this.props.closeModal();
    }
    return Navigation.pop(this.props.componentId);
  }

  navigateToShippingLabel() {
    const {
      order_number: orderNumber,
      outbound_shipment: {
        label_url: labelUrl,
        tracking_number: trackingNumber,
        tracking_url_provider: trackingUrlProvider,
      },
    } = this.props.data;

    if (
      labelUrl === '' ||
      trackingNumber === '' ||
      trackingUrlProvider === ''
    ) {
      oneButtonAlert(
        'Sorry',
        'An error occurred with pulling your outbound shipment. Please try again, or contact support.',
        'Continue',
      );
    } else {
      Navigation.push(this.props.componentId, {
        component: {
          name: Routes.ShipmentInformation,
          passProps: {
            orderNumber,
            isOutboundShipment: true,
            labelUrl,
            trackingNumber,
            trackingUrlProvider,
          },
          options: {
            bottomTabs: { visible: false },
          },
        },
      });
    }
  }

  async showActionSheetButtons() {
    const options = {
      options: ['Track Shipment', 'Contact Support', 'Cancel'],
      cancelButtonIndex: 2,
      title: 'Order Options',
      tintColor: 'black',
    };

    const orderState = this.props.data.state;

    ActionSheetIOS.showActionSheetWithOptions(options, async result => {
      switch (result) {
        case 0:
          if (
            orderState === 'warehouse_shipped_to_customer' ||
            orderState === 'delivered_to_customer'
          ) {
            this.navigateToShippingLabel();
          } else {
            oneButtonAlert(
              'No Shipping Label',
              'You will be able to view a shipping label once we authenticate and ship the product out of our warehouse.',
              { text: 'continue' },
            );
          }

          break;
        case 1:
          contactSupportWithOrder('order', this.props.data.order_number);
          break;
        default:
          break;
      }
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
                status: this.props.data.state,
                isListing: false,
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
    const { data, closeModal } = this.props;
    const { order_number: orderNumber } = data;
    const {
      product: { name, photos },
      size,
    } = data.listing;

    const askingPrice = data.listing.asking_price;

    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <SettingsCustomNavBar
            title="Order Details"
            isWhite={false}
            leftImage={closeModal ? Images.closeIcon : Images.backArrowIcon}
            onPressLeft={this.onNavBarPressLeft}
            rightText="•••"
            isPushingContentDown
            topOffset={NAV_TOP_OFFSET}
            onPressRight={this.showActionSheetButtons}
          />
          <DetailsCard
            name={name}
            size={size}
            price={askingPrice}
            photos={photos}
            isOffer={false}
            isOrderDetails
            orderNumber={orderNumber}
          />
          <HorizontalThreePointProgress
            firstLabel="Shipped"
            secondLabel="Authenticated"
            thirdLabel="Delivered"
            firstCompleted={hasShippedOrder(this.props.data.state)}
            secondCompleted={hasAuthenticatedOrder(this.props.data.state)}
            thirdCompleted={hasBeenReceivedOrder(this.props.data.state)}
            authenticationRejected={orderAuthenticationFailed(
              'warehouse_rejected',
            )}
            shippingRejected={orderShipmentFailed(this.props.data.state)}
            deliveryFailed={orderDeliveryFailed(this.props.data.state)}
          />
          <View style={styles.orderConfirmationContainer}>
            {statusBlurb(this.props.data.state, this.props.user.data.email)}
          </View>
          <Divider width="85%" />
          <ShippedToContainer
            name={this.props.data.outbound_shipment.address.addressee}
            addressOne={formatAddressLineOne(
              this.props.data.outbound_shipment.address.street_address,
              this.props.data.outbound_shipment.address.secondary_address,
            )}
            addressTwo={formatAddressLineTwo(
              this.props.data.outbound_shipment.address.city,
              this.props.data.outbound_shipment.address.state,
              this.props.data.outbound_shipment.address.zip,
            )}
          />
          <Divider width="85%" />
          <PricingBreakdownOrdersView
            soldPrice={this.props.data.listing.asking_price}
            shippingFee={buyerShippingFee()}
          />
        </ScrollView>
        <FloatingRoundedButton
          title=" View Progress "
          onPress={this.showProgressModal}
        />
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
    outbound_shipment: {
      address: {
        addressee: PropTypes.string.isRequired,
        city: PropTypes.string.isRequired,
        state: PropTypes.string.isRequired,
        street_address: PropTypes.string.isRequired,
        secondary_address: PropTypes.string.isRequired,
        zip: PropTypes.string.isRequired,
      },
    },
  }).isRequired,
  closeModal: PropTypes.func,
  componentId: PropTypes.string.isRequired,
  user: PropTypes.shape({
    data: PropTypes.shape({
      uuid: PropTypes.string,
      username: PropTypes.string,
      fullName: PropTypes.string,
      email: PropTypes.string,
    }),
    sellerProfile: PropTypes.objectOf(
      PropTypes.oneOfType(PropTypes.string, PropTypes.number),
    ),
  }).isRequired,
};

OrderDetailsScreen.defaultProps = {
  closeModal: null,
};

const mapStateToProps = state => ({
  user: state.user,
});

export default connect(
  mapStateToProps,
  null,
)(OrderDetailsScreen);
