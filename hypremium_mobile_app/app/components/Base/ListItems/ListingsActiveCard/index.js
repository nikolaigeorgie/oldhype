import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { monthDateAndYearFormatter } from '../../../../lib/utils/DateFormatter';
import { humanizeSize } from '../../../../lib/utils/ListingUtils';
import ListingsActiveCardView from './Views';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class ListingsActiveCard extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
    this.handleOfferText = this.handleOfferText.bind(this);
    this.handleUsedAndSizeText = this.handleUsedAndSizeText.bind(this);
  }

  async onPress() {
    await Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingDetails,
        passProps: {
          data: this.props.data,
          profileListingsScreen: this.props.componentId,
        },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  handleOfferText() {
    return this.props.highestOffer === 0
      ? 'N/A'
      : `$${this.props.highestOffer / 100}`;
  }

  handleUsedAndSizeText() {
    return `${this.props.data.is_new ? 'New' : 'Used'} / ${humanizeSize(
      this.props.data.size,
    )}`;
  }

  render() {
    return (
      <ListingsActiveCardView
        lowestListing={this.props.lowestListing}
        offerText={this.handleOfferText()}
        askingPrice={this.props.data.asking_price}
        timeStamp={monthDateAndYearFormatter(this.props.data.created_at)}
        photo={safeImage(this.props.data.product.photos_thumb)}
        title={this.props.data.product.name}
        sizeAndConditionText={this.handleUsedAndSizeText()}
        onPress={this.onPress}
      />
    );
  }
}

ListingsActiveCard.propTypes = {
  data: PropTypes.shape({
    product: PropTypes.shape({
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
      name: PropTypes.string.isRequired,
      lowest_listing: PropTypes.number.isRequired,
      highest_offer: PropTypes.number.isRequired,
    }).isRequired,
    action_deadline: PropTypes.string,
    created_at: PropTypes.string.isRequired,
    is_new: PropTypes.bool.isRequired,
    asking_price: PropTypes.number,
    defects: PropTypes.arrayOf(PropTypes.string),
    id: PropTypes.number,
    name: PropTypes.string,
    order_id: PropTypes.number,
    packaging: PropTypes.string,
    product_id: PropTypes.number,
    seller_profile_id: PropTypes.number,
    size: PropTypes.string,
    state: PropTypes.string.isRequired,
    tags: PropTypes.bool,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  lowestListing: PropTypes.number.isRequired,
  highestOffer: PropTypes.number.isRequired,
};

export default ListingsActiveCard;
