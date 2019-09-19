import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import PropTypes from 'prop-types';
import { Colors } from '../../../../../themes';
import styles from './styles';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

class OffersReceivedListItemView extends PureComponent {
  render() {
    return (
      <TouchableOpacity
        onPress={this.props.navigateToDetailedScreen}
        style={styles.mainContainer}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: safeImage(this.props.item.listing.product.photos_thumb),
            }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <View style={styles.infoContainer}>
          <View style={styles.circleContainer}>
            <AnimatedCircularProgress
              size={62}
              width={5}
              duration={2000}
              fill={this.props.percentageFilled}
              tintColor={
                this.props.percentageFilled > 100 ? Colors.green : Colors.black
              }
              backgroundColor={Colors.opaqueGray}
            >
              {fill => (
                <Text style={styles.percentageText} adjustsFontSizeToFit>
                  {Math.round((100 * fill) / 100)}%
                </Text>
              )}
            </AnimatedCircularProgress>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabelText}>Offer</Text>
            <View style={styles.offerContainer}>
              <Text style={styles.offerText}>
                ${this.props.item.charge_amount / 100}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
}

OffersReceivedListItemView.propTypes = {
  item: PropTypes.shape({
    charge_amount: PropTypes.number.isRequired,
    listing: PropTypes.shape({
      product: PropTypes.shape({
        photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
      }).isRequired,
    }).isRequired,
  }).isRequired,
  percentageFilled: PropTypes.number.isRequired,
  navigateToDetailedScreen: PropTypes.func.isRequired,
};

export default OffersReceivedListItemView;
