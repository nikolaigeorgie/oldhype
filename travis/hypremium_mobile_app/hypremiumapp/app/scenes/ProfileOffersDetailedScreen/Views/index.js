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
        <SettingsNavBar headerText="Offers List" />
        <OffersForProductList
          data={this.props.offersForProduct}
          isLoading={this.props.isLoading}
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
};

export default ProfileOffersDetailedScreenView;
