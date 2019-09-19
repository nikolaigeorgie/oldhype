import React, { PureComponent } from 'react';
import { Animated, TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';
import TrendingCardHeader from './TrendingCardHeader';
import TrendingCardFooter from './TrendingCardFooter';
import styles from './styles';
import FastImage from '../../../../FastImage';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

class AnimatedTrendingCardView extends PureComponent {
  render() {
    const { transitionAnimation, index, product } = this.props;
    const {
      name,
      brand,
      total_new_orders: totalSold,
      weekly_views: weeklyViews,
      last_sold_at: lastSoldPrice,
    } = product;

    return (
      <TouchableWithoutFeedback onPress={this.props.onPress}>
        <Animated.View style={[styles.wrapper, transitionAnimation(index)]}>
          <Animated.View style={[styles.container]}>
            <TrendingCardHeader
              brand={brand}
              lastSoldPrice={lastSoldPrice}
              name={name}
            />
            <View style={styles.imageContainer}>
              <FastImage
                source={{
                  uri: safeImage(product.photos_thumb),
                }}
                photo={safeImage(product.photos_thumb)}
                style={styles.productImage}
                resizeMode="contain"
              />
            </View>
            <TrendingCardFooter
              weeklyView={weeklyViews}
              totalSold={totalSold}
            />
          </Animated.View>
        </Animated.View>
      </TouchableWithoutFeedback>
    );
  }
}
AnimatedTrendingCardView.propTypes = {
  index: PropTypes.number.isRequired,
  product: PropTypes.shape({
    total_new_orders: PropTypes.number,
    weekly_views: PropTypes.number,
    id: PropTypes.number,
    name: PropTypes.string,
    photos: PropTypes.array,
    products: PropTypes.shape({
      listings: PropTypes.arrayOf(
        PropTypes.shape({
          asking_price: PropTypes.number,
        }),
      ),
    }),
    brand: PropTypes.shape({
      logo: PropTypes.string.isRequired,
    }),
    last_sold_at: PropTypes.number.isRequired,
  }).isRequired,
  transitionAnimation: PropTypes.func.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default AnimatedTrendingCardView;
