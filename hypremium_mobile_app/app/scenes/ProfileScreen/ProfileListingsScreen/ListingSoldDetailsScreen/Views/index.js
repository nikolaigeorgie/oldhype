import React, { Component } from 'react';
import { ScrollView, View, Text } from 'react-native';
import PropTypes from 'prop-types';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import Images from '../../../../../themes/Images';
import styles from './styles';
import HorizontalThreePointProgress from '../../../../../components/HorizontalThreePointProgress';
import Divider from '../../../../../components/Base/Views/Divider';
import ShippedToContainer from '../../../../../components/ShippedToContainer';
import TimerModal from '../../../../../components/Base/Modals/TimerModal';
import TimeoutModal from '../../../../../components/Base/Modals/TimeoutModal';
import FloatingRoundedButton from '../../../../../components/Base/Buttons/FloatingRoundedButton';
import SoldListingDetailsCard from '../../../../../components/SoldListingDetailsCard';
import PriceBreakdownListingsView from './PricingBreakdownListingsView';
import {
  feesForListingWithoutShipping,
  feesForOutboundShipping,
} from '../../../../../lib/utils/ListingUtils';

class ListingSoldDetailsScreenView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <ScrollView>
          <CustomNavBar
            title={this.props.title}
            rightImage={Images.shareDots}
            leftImage={Images.backArrowIcon}
            onPressRight={this.props.showActionSheet}
            onPressLeft={this.props.navBarOnPressLeft}
            titleStyle={styles.titleStyle}
            marginTop={15}
            top={0}
          />
          <View style={{ height: 30 }} />
          <SoldListingDetailsCard
            photos={this.props.photos}
            size={this.props.size}
            price={this.props.price}
            orderNumber={this.props.orderNumber}
            hasShipped={this.props.hasShipped}
            viewButtonOnPress={this.props.viewButtonOnPress}
          />
          <HorizontalThreePointProgress
            firstLabel="Shipped"
            secondLabel="Authenticated"
            thirdLabel="Delivered"
            firstCompleted={this.props.hasShipped}
            shippingRejected={this.props.status === 'time_out_shipment'}
            secondCompleted={this.props.hasAuthenticated}
            authenticationRejected={
              this.props.status === 'warehouse_rejected' ||
              this.props.status === 'shipped_to_seller'
            }
            thirdCompleted={this.props.hasDelivered}
          />
          <Text style={styles.shippingText}>
            We sent your prepaid shipping label to {this.props.email}. Please
            print the label, attach to the package, and drop it off via courier.
          </Text>
          <Divider width="85%" />
          <ShippedToContainer
            name="Hypremium, Inc."
            addressOne="1800 Vine St, Suite 303"
            addressTwo="Los Angeles, CA, 90028"
          />
          <Divider width="85%" />
          <PriceBreakdownListingsView
            soldPrice={this.props.price}
            listingFees={feesForListingWithoutShipping(this.props.price)}
            shippingFee={feesForOutboundShipping()}
          />
        </ScrollView>
        <TimerModal
          isVisible={this.props.shipmentModalIsVisible}
          closeModal={this.props.closeModal}
          headerText="Confirm Shipment"
          explanationText="Please confirm having shipped item. The sale will be cancelled otherwise."
          actionDeadline={this.props.actionDeadline}
          image={Images.truckIcon}
          confirmPressed={this.props.confirmShipment}
          shippingLabelPressed={this.props.showShippingInformation}
          confirmIsLoading={this.props.confirmIsLoading}
          confirmedHeaderText="Confirmed."
          confirmedExplanationText="We will review your item at our warehouse and notify you once we authenticate it."
          confirmedButtonText="DONE"
          confirmedButtonOnPress={this.props.closeModal}
          loadingInformation={this.props.loadingShippingInformation}
        />
        <TimeoutModal
          isVisible={this.props.showTimeoutModal}
          closeModal={this.props.closeTimeoutModal}
          relistPressed={this.props.relistListing}
          deactivatePressed={this.props.deactivateListing}
          relistLoading={this.props.relistLoading}
          deactivateLoading={this.props.deactivateLoading}
          failedToShip={this.props.failedToShip}
        />
        <FloatingRoundedButton
          title=" View Progress "
          onPress={this.props.showProgressModal}
        />
      </View>
    );
  }
}

ListingSoldDetailsScreenView.propTypes = {
  actionDeadline: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  orderNumber: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
  size: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  email: PropTypes.string.isRequired,
  navBarOnPressLeft: PropTypes.func.isRequired,
  showActionSheet: PropTypes.func.isRequired,
  hasShipped: PropTypes.bool.isRequired,
  hasAuthenticated: PropTypes.bool.isRequired,
  hasDelivered: PropTypes.bool.isRequired,
  viewButtonOnPress: PropTypes.func.isRequired,
  showProgressModal: PropTypes.func.isRequired,
  // shipment modal
  shipmentModalIsVisible: PropTypes.bool.isRequired,
  loadingShippingInformation: PropTypes.bool.isRequired,
  showShippingInformation: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  confirmShipment: PropTypes.func.isRequired,
  confirmIsLoading: PropTypes.bool.isRequired,
  // timeout modal
  showTimeoutModal: PropTypes.bool.isRequired,
  closeTimeoutModal: PropTypes.func.isRequired,
  relistListing: PropTypes.func.isRequired,
  deactivateListing: PropTypes.func.isRequired,
  relistLoading: PropTypes.bool.isRequired,
  deactivateLoading: PropTypes.bool.isRequired,
  failedToShip: PropTypes.bool.isRequired,
};

export default ListingSoldDetailsScreenView;
