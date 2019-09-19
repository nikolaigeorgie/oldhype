import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import AnimatedTrendingCardView from './AnimatedTrendingCardView';
import { Scaled } from '../../../../themes';

const X_OFFSET =
  ifIphoneX(Scaled.screen.width * 0.2) || Scaled.screen.width * 0.25;

class AnimatedTrendingCard extends PureComponent {
  constructor(props) {
    super(props);
    this.transitionAnimation = this.transitionAnimation.bind(this);
  }

  transitionAnimation(index) {
    const firstTranslateY = index === 0 ? -10 : 40;
    const firstTranslateX = index === 0 ? 0 : X_OFFSET;
    const firstScale = index === 0 ? 1 : 0.9;

    return {
      transform: [
        {
          translateY: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstTranslateY, -10, 40],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [-firstTranslateX, 0, X_OFFSET],
            extrapolate: 'clamp',
          }),
        },
        {
          scale: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstScale, 1, 0.9],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  render() {
    return (
      <AnimatedTrendingCardView
        index={this.props.index}
        animatedValue={this.props.animatedValue}
        product={this.props.product}
        transitionAnimation={this.transitionAnimation}
        onPress={this.props.onPress}
      />
    );
  }
}

AnimatedTrendingCard.propTypes = {
  animatedValue: PropTypes.shape({
    value: PropTypes.number,
    interpolate: PropTypes.func,
  }).isRequired,
  index: PropTypes.number.isRequired,
  product: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    photos: PropTypes.array,
    products: PropTypes.array,
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        asking_price: PropTypes.number.isRequired,
      }).isRequired,
    ).isRequired,
  }).isRequired,
  onPress: PropTypes.func.isRequired,
};

export default AnimatedTrendingCard;
