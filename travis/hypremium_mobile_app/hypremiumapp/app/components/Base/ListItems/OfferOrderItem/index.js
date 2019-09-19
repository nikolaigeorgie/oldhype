import React, { PureComponent } from 'react';
import { LayoutAnimation } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import OfferOrderItemView from './Views';

class OfferOrderItem extends PureComponent {
  constructor() {
    super();
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    LayoutAnimation.configureNext(null);
    const { item } = this.props;
    item.isOffer = this.props.isOffer;
    NavigationActions.orderDetails({ data: item });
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
};

export default OfferOrderItem;
