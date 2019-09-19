import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import OffersListItemView from './Views';
import { Scaled } from '../../../../themes';

const X_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.15) || Scaled.screen.width * 0.25;

class OffersListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      acceptModalIsVisible: false,
    };
    this.toggleModal = this.toggleModal.bind(this);
    this.transitionAnimation = this.transitionAnimation.bind(this);
  }

  toggleModal() {
    this.setState({ acceptModalIsVisible: !this.state.acceptModalIsVisible });
  }

  transitionAnimation(index) {
    return {
      transform: [
        {
          translateY: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [40, -10, 40],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [-X_OFFSET, 0, X_OFFSET],
          }),
        },
        {
          scale: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.9, 1, 0.9],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  render() {
    return (
      <OffersListItemView
        item={this.props.item}
        index={this.props.index}
        acceptModalIsVisible={this.state.acceptModalIsVisible}
        toggleModal={this.toggleModal}
        transitionAnimation={this.transitionAnimation}
      />
    );
  }
}

OffersListItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    charge_amount: PropTypes.number.isRequired,
    Listing: PropTypes.shape({
      product: PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
        name: PropTypes.string.isRequired,
      }),
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  animatedValue: PropTypes.shape({
    value: PropTypes.number,
    interpolate: PropTypes.func,
  }).isRequired,
};

export default OffersListItem;
