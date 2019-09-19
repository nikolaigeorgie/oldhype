import React, { PureComponent } from 'react';
import { Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled, Images } from '../../../../../themes';
import styles from './styles';

const height = Scaled.screen.width / 2;
const width = Scaled.screen.width / 2.6;

class HighestOffersListItemView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.imageContainer}>
          <ProductLightBox
            product={this.props.item}
            height={height}
            width={width}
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
};

export default HighestOffersListItemView;
