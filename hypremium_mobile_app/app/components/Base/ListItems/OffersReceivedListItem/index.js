import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import OffersReceivedListItemView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class OffersReceivedListItem extends PureComponent {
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
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ProfileOffersDetailsScreen,
        passProps: {
          productID: this.props.item.listing.product.id,
          listingID: this.props.item.listing.id,
          size: this.props.item.listing.size,
        },
      },
    });
  }

  render() {
    return (
      <OffersReceivedListItemView
        item={this.props.item}
        percentageFilled={this.percentage}
        navigateToDetailedScreen={this.navigateToDetailedScreen}
      />
    );
  }
}

OffersReceivedListItem.propTypes = {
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
  componentId: PropTypes.string.isRequired,
};

export default OffersReceivedListItem;
