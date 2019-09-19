import React, { Component } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import styles from './styles';

class ListingsActiveCardView extends Component {
  render() {
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.cardTouchableContainer}
          onPress={this.props.onPress}
        >
          <View style={styles.itemsContainer}>
            <View style={styles.leftContainer}>
              <View style={styles.titleContainer}>
                <Text style={styles.titleText} numberOfLines={2}>
                  {this.props.title}
                </Text>
                <Text style={styles.sizeText}>
                  {this.props.sizeAndConditionText}
                </Text>
              </View>
              <View style={styles.imageContainer}>
                <Image
                  source={{
                    uri: this.props.photo,
                  }}
                  style={styles.image}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.dotAndDateContainer}>
                <View style={styles.dot} />
                <Text style={styles.timestampText}>{this.props.timeStamp}</Text>
              </View>
            </View>
            <View style={styles.detailsContainer}>
              <View style={styles.sellingPriceContainer}>
                <Text style={styles.priceLabel}>Your Price:</Text>
                <Text style={styles.priceText}>${this.props.askingPrice}</Text>
              </View>
              <View style={styles.offerAndLowestListingContainer}>
                <View style={styles.smallDetailsContainer}>
                  <Text style={styles.detailsLabel}>TOP OFFER</Text>
                  <View style={styles.detailsPriceContainer}>
                    <Text style={styles.detailsText}>
                      {this.props.offerText}
                    </Text>
                  </View>
                </View>
                <View style={styles.smallDetailsContainer}>
                  <Text style={styles.detailsLabel}>LOW PRICE</Text>
                  <View style={styles.detailsPriceContainer}>
                    <Text style={styles.detailsText}>
                      ${this.props.lowestListing}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

ListingsActiveCardView.propTypes = {
  lowestListing: PropTypes.number.isRequired,
  offerText: PropTypes.string.isRequired,
  askingPrice: PropTypes.number.isRequired,
  timeStamp: PropTypes.string.isRequired,
  photo: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  sizeAndConditionText: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default ListingsActiveCardView;
