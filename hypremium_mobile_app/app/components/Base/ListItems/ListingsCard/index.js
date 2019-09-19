import React, { PureComponent } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { humanizeSize } from '../../../../lib/utils/ListingUtils';
import { monthDateAndYearFormatter } from '../../../../lib/utils/DateFormatter';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import ListingsCardView from './Views';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class ListingsCard extends PureComponent {
  constructor(props) {
    super(props);

    this.onPress = this.onPress.bind(this);
    this.handleUsedAndSizeText = this.handleUsedAndSizeText.bind(this);
  }

  onPress() {
    return Navigation.push(this.props.componentId, {
      component: {
        name: Routes.ListingSoldDetailsScreen,
        passProps: { data: this.props.data },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  handleUsedAndSizeText() {
    return `${this.props.data.is_new ? 'New' : 'Used'} / ${humanizeSize(
      this.props.data.size,
    )}`;
  }

  render() {
    return (
      <ListingsCardView
        askingPrice={this.props.data.asking_price}
        listingState={this.props.data.state}
        timeStamp={monthDateAndYearFormatter(this.props.data.created_at)}
        photo={safeImage(this.props.data.product.photos_thumb)}
        sizeAndConditionText={this.handleUsedAndSizeText()}
        title={this.props.data.product.name}
        onPress={this.onPress}
      />
    );
  }
}

ListingsCard.propTypes = {
  data: PropTypes.shape({
    product: PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string.isRequired),
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
      name: PropTypes.string.isRequired,
      weekly_views: PropTypes.number.isRequired,
    }).isRequired,
    action_deadline: PropTypes.string,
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
    is_new: PropTypes.bool.isRequired,
    created_at: PropTypes.string.isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default ListingsCard;
