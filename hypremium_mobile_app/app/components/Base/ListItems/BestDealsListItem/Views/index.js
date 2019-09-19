import React, { PureComponent } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled } from '../../../../../themes';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

const height = Scaled.screen.width / 2;
const width = Scaled.screen.width / 2.6;

class BestDealsListItemView extends PureComponent {
  render() {
    const {
      item: { product: item, current_price: currentPrice, discount },
    } = this.props;

    const oldPriceAverage = Math.round(currentPrice / (discount - 1));

    return (
      <View style={styles.mainContainer}>
        <View style={styles.imageContainer}>
          <ProductLightBox
            product={item}
            height={height}
            width={width}
            componentId={this.props.componentId}
            photo={safeImage(item.photos_thumb)}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.categoryText}>{item.subcategory.name}</Text>
          <View style={styles.pricesContainer}>
            <Text style={styles.priceText}>{`$${currentPrice}`}</Text>
            <Text style={styles.oldPriceText}>{`$${oldPriceAverage}`}</Text>
          </View>
        </View>
      </View>
    );
  }
}

BestDealsListItemView.propTypes = {
  item: PropTypes.shape({
    current_price: PropTypes.number.isRequired,
    discount: PropTypes.number.isRequired,
    product: PropTypes.shape({
      name: PropTypes.string.isRequired,
      id: PropTypes.number.isRequired,
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      subcategory: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }),
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default BestDealsListItemView;
