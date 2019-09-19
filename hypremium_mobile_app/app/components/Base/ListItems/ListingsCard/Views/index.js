import React, { Component } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import styles from './styles';
import {
  listingStateColor,
  listingStateTitle,
} from '../../../../../lib/utils/ListingUtils';

class ListingsCardView extends Component {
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
              <View style={styles.stateContainer}>
                <Text
                  style={[
                    styles.itemState,
                    { color: listingStateColor(this.props.listingState) },
                  ]}
                >
                  {listingStateTitle(this.props.listingState)}
                </Text>
              </View>
              <View style={styles.priceContainer}>
                <View style={styles.smallDetailsContainer}>
                  <Text style={styles.detailsLabel}>YOUR PRICE</Text>
                  <View style={styles.detailsPriceContainer}>
                    <Text style={styles.detailsText}>
                      ${this.props.askingPrice}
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

ListingsCardView.propTypes = {
  askingPrice: PropTypes.number.isRequired,
  listingState: PropTypes.string.isRequired,
  timeStamp: PropTypes.string.isRequired,
  photo: PropTypes.string.isRequired,
  sizeAndConditionText: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default ListingsCardView;
