import React, { PureComponent } from 'react';
import { Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled, Images } from '../../../../../themes';
import styles from './styles';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

const height = Scaled.screen.width / 3;
const width = Scaled.screen.width / 2.5;

class HighestOffersListItemView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={[styles.imageContainer, { height }]}>
          <ProductLightBox
            product={this.props.item}
            photo={safeImage(this.props.item.photos_thumb)}
            componentId={this.props.componentId}
            imageHeight={height}
            imageWidth={width}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.titleText} numberOfLines={1}>
            {this.props.item.name}
          </Text>
          {/* TODO change the pr0ps to the real price, see proptypes. */}
          <View style={styles.priceContainer}>
            <Image style={styles.upArrow} source={Images.downArrow} />
            <Text style={styles.priceText}>{`$${this.props.item.highest_offer /
              100}`}</Text>
          </View>
        </View>
      </View>
    );
  }
}

HighestOffersListItemView.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string,
    asking_price: PropTypes.string,
    photos_thumb: PropTypes.arrayOf(PropTypes.string),
    highest_offer: PropTypes.number.isRequired,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
};

export default HighestOffersListItemView;
