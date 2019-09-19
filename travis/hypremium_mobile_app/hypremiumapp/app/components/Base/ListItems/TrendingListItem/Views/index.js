import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import ProductLightBox from '../../../LightBoxes/LightBoxCards/ProductLightBox';
import { Scaled } from '../../../../../themes';
import styles from './styles';

const height = Scaled.screen.width / 5;
const width = Scaled.screen.width / 5;

class TrendingListItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.showProductDetails}
        style={styles.mainContainer}
      >
        <View style={styles.imageContainer}>
          <ProductLightBox
            product={this.props.item}
            height={height}
            width={width}
            ref={this.props.registerLightBoxRef}
          />
        </View>
        <View style={styles.rankContainer}>
          <Text style={styles.rankText}>{this.props.index + 1}</Text>
        </View>
        <TouchableOpacity
          onPress={this.props.showProductDetails}
          style={styles.descriptionContainer}
        >
          <Text style={styles.titleText} ellipsizeMode="tail" numberOfLines={1}>
            {this.props.item.name}
          </Text>
          <Text style={styles.categoryText}>
            {this.props.item.subcategory.name}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }
}

TrendingListItemView.propTypes = {
  item: PropTypes.shape({
    name: PropTypes.string.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    subcategory: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  registerLightBoxRef: PropTypes.func.isRequired,
  showProductDetails: PropTypes.func.isRequired,
};

export default TrendingListItemView;
