import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import { ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import { Images } from '../../../../themes';
import styles from './styles';
import ListingStatusBar from '../../../../components/ListingStatusBar';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import OrderStatusBar from '../../ProfileOrdersScreen/OrderDetailsScreen/OrderStatusBar';

class ListingProgressScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.closeModal = this.closeModal.bind(this);
  }

  async closeModal() {
    await Navigation.dismissModal(this.props.componentId);
  }

  render() {
    return (
      <View style={styles.container}>
        <SettingsNavBar
          customLeftIcon={Images.closeIcon}
          hasShadow
          headerText={`${this.props.isListing ? 'Listing' : 'Order'} Progress`}
          customOnPress={this.closeModal}
          isOverlay
        />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {this.props.isListing ? (
            <ListingStatusBar status={this.props.status} />
          ) : (
            <OrderStatusBar status={this.props.status} />
          )}
        </ScrollView>
      </View>
    );
  }
}

ListingProgressScreen.propTypes = {
  status: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
  isListing: PropTypes.bool,
};

ListingProgressScreen.defaultProps = {
  isListing: true,
};

export default ListingProgressScreen;
