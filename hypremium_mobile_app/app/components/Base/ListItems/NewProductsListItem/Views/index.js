import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled } from '../../../../../themes';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

const height = Scaled.screen.width / 2;
const width = Scaled.screen.width / 2.6;

class NewProductsListItemView extends PureComponent {
  render() {
    const { lowest_listing: lowestListing } = this.props.item;
    const isSoldOut = lowestListing === 0;

    return (
      <TouchableOpacity
        style={styles.mainContainer}
        onPress={this.props.onPress}
      >
        <View style={styles.imageContainer}>
          <ProductLightBox
            product={this.props.item}
            height={height}
            photo={safeImage(this.props.item.photos_thumb)}
            componentId={this.props.componentId}
            width={width}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {this.props.item.name}
          </Text>
          <Text style={styles.categoryText} numberOfLines={1}>
            {this.props.item.subcategory.name}
          </Text>
          <View style={styles.pricesContainer}>
            <Text
              style={[styles.priceText, isSoldOut && styles.soldOutText]}
            >{`${isSoldOut ? 'Sold out' : `$${lowestListing}`}`}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
}

NewProductsListItemView.propTypes = {
  onPress: PropTypes.func.isRequired,
  item: PropTypes.shape({
    lowest_listing: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default NewProductsListItemView;
