import React, { PureComponent } from 'react';
import { Actions as NavigationActions } from 'react-native-router-flux';
import PropTypes from 'prop-types';
import OffersListItemView from './Views';

class OffersListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.percentage = this.percentageFilled();

    this.navigateToDetailedScreen = this.navigateToDetailedScreen.bind(this);
  }

  percentageFilled() {
    const {
      charge_amount: chargeAmount,
      listing: { asking_price: askingPrice },
    } = this.props.item;

    return Math.round(100 * ((chargeAmount / 100 / askingPrice) * 100)) / 100;
  }

  navigateToDetailedScreen() {
    NavigationActions.profileOffersDetailedScreen({
      productID: this.props.item.listing.product.id,
      listingID: this.props.item.listing.id,
      size: this.props.item.listing.size,
    });
  }

  render() {
    return (
      <OffersListItemView
        item={this.props.item}
        percentageFilled={this.percentage}
        navigateToDetailedScreen={this.navigateToDetailedScreen}
      />
    );
  }
}

OffersListItem.propTypes = {
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    listing: PropTypes.shape({
      id: PropTypes.number.isRequired,
      size: PropTypes.string.isRequired,
      product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
};

export default OffersListItem;
