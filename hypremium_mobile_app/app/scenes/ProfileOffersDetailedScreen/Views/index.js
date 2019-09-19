import React, { PureComponent } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import OffersForProductList from '../../../components/Base/Lists/OffersForProductList';

class ProfileOffersDetailedScreenView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          componentId={this.props.componentId}
          headerText="Offers List"
        />
        <OffersForProductList
          data={this.props.offersForProduct}
          listingIDs={this.props.listingIDs}
          isLoading={this.props.isLoading}
          componentId={this.props.componentId}
          refreshOffersForProduct={this.props.refreshOffersForProduct}
        />
      </View>
    );
  }
}

ProfileOffersDetailedScreenView.propTypes = {
  offersForProduct: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      charge_amount: PropTypes.number.isRequired,
      product_id: PropTypes.number.isRequired,
      size: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
  listingIDs: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
  refreshOffersForProduct: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default ProfileOffersDetailedScreenView;
