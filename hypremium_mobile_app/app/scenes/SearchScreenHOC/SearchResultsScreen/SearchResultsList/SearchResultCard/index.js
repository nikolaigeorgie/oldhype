import React, { Component } from 'react';
import { View, Text, TouchableWithoutFeedback, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import Colors from '../../../../../themes/Colors';

class SearchResultCard extends Component {
  constructor(props) {
    super(props);
    this.renderBottomText = this.renderBottomText.bind(this);
    this.isSoldOut = this.isSoldOut.bind(this);
  }

  isSoldOut() {
    return this.props.product.lowest_listing === 0;
  }

  renderBottomText() {
    const { lowest_listing: lowestListing } = this.props.product;
    return (
      <View style={styles.bottomCard}>
        <View style={styles.textContainer}>
          <Text numberOfLines={2} style={styles.productName}>
            {this.props.product.name}
          </Text>
          <Text style={styles.productCategory}>
            {this.props.product.subcategory.category.name}
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text
            style={[
              styles.priceStyle,
              {
                color: this.isSoldOut() ? Colors.HLighterGray : Colors.black,
              },
            ]}
          >
            {this.isSoldOut() ? 'Sold Out' : `$${lowestListing}`}
          </Text>
        </View>
      </View>
    );
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={this.props.onPress}>
        <View style={styles.container}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: this.props.product.photos_thumb[0] }}
              resizeMode="contain"
              style={styles.productImage}
            />
          </View>
          {this.renderBottomText()}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

SearchResultCard.defaultProps = {
  onPress: () => {},
};

SearchResultCard.propTypes = {
  onPress: PropTypes.func,
  product: PropTypes.shape({
    name: PropTypes.string.isRequired,
    subcategory: PropTypes.shape({
      category: PropTypes.shape({
        name: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
    lowest_listing: PropTypes.number.isRequired,
    sold_out: PropTypes.bool.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
      }),
    ),
    id: PropTypes.number.isRequired,
  }).isRequired,
};

export default SearchResultCard;
