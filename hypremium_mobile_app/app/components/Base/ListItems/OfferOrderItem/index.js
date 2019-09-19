import React, { PureComponent } from 'react';
import { LayoutAnimation } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import OfferOrderItemView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

class OfferOrderItem extends PureComponent {
  constructor() {
    super();
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    LayoutAnimation.configureNext(null);
    const { item, isOffer } = this.props;
    if (item.isOffer === undefined || item.isOffer === null) {
      item.isOffer = isOffer;
    }

    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.OrderDetails,
        passProps: { data: item },
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  render() {
    return (
      <OfferOrderItemView
        item={this.props.item}
        isOffer={this.props.isOffer}
        onPress={this.onPress}
      />
    );
  }
}

OfferOrderItem.propTypes = {
  item: PropTypes.shape({
    item: PropTypes.shape({
      state: PropTypes.string,
      listing: PropTypes.shape({
        product: PropTypes.shape({
          photos: PropTypes.arrayOf(PropTypes.string),
        }),
      }),
    }),
  }).isRequired,
  isOffer: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default OfferOrderItem;
