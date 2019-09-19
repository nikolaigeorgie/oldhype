import React, { Component } from 'react';
import { Animated } from 'react-native';
import PropTypes from 'prop-types';
import OffersForProductListItemView from './Views';

const ANIMATION_DURATION = 400;
const CARD_ANIMATION_DELAY = 150;

class OffersForProductListItem extends Component {
  constructor(props) {
    super(props);
    this.animated = new Animated.Value(0);
    this.onPressAccept = this.onPressAccept.bind(this);
    this.onPressHide = this.onPressHide.bind(this);
  }

  componentDidMount() {
    setTimeout(() => {
      Animated.timing(this.animated, {
        toValue: 1,
        duration: ANIMATION_DURATION,
      }).start();
    }, CARD_ANIMATION_DELAY * this.props.index);
  }

  onPressAccept() {
    this.props.onPressAccept(this.props.item, this.props.index);
  }

  onPressHide() {
    this.props.onPressHide(this.props.item, this.props.index);
  }

  render() {
    return (
      <OffersForProductListItemView
        item={this.props.item}
        brandPhoto={this.props.item.product.brand.logo_circle}
        title={this.props.item.product.name}
        chargeAmount={this.props.item.charge_amount / 100}
        timestamp={this.props.item.created_at}
        isLastItem={this.props.isLastItem}
        animated={this.animated}
        onPressHide={this.onPressHide}
        onPressAccept={this.onPressAccept}
      />
    );
  }
}

OffersForProductListItem.propTypes = {
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    created_at: PropTypes.string.isRequired,
    product: PropTypes.shape({
      name: PropTypes.string.isRequired,
      brand: PropTypes.shape({
        logo_circle: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  isLastItem: PropTypes.bool.isRequired,
  onPressAccept: PropTypes.func.isRequired,
  onPressHide: PropTypes.func.isRequired,
};

export default OffersForProductListItem;
