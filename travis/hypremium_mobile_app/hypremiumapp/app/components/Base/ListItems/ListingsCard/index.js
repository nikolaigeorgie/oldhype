import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import Image from 'react-native-fast-image';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../../../themes/index';
import styles from './styles';
import {
  listingStateColor,
  listingStateTitle,
} from '../../../../lib/utils/ListingUtils';

const itemState = listingState => (
  <Text style={[styles.itemState, { color: listingStateColor(listingState) }]}>
    {listingStateTitle(listingState)}
  </Text>
);

class ListingsCard extends PureComponent {
  constructor(props) {
    super(props);
    this.onPress = this.onPress.bind(this);
  }

  onPress() {
    NavigationActions.listingDetails({ data: this.props.data });
    this.props.unmount();
  }

  render() {
    const { photos_thumb: photosThumbnail } = this.props.data.product;
    return (
      <View style={styles.containerView}>
        <TouchableOpacity
          style={styles.cardTouchableContainer}
          onPress={this.onPress}
        >
          <View style={styles.itemsContainer}>
            <View style={styles.imageContainer}>
              <Image
                source={{
                  uri: photosThumbnail[0],
                }}
                style={styles.image}
                resizeMode="contain"
              />
            </View>
            <View style={styles.detailsContainer}>
              <Text style={styles.itemTitle} numberOfLines={2}>
                {this.props.data.product.name}
              </Text>
              <View style={styles.smallTextContainer}>
                <Text style={styles.sizeText}>{this.props.data.size}</Text>
              </View>
              <Text style={styles.priceText}>
                ${this.props.data.asking_price}
              </Text>
              {itemState(this.props.data.state)}
              <View style={styles.viewCount}>
                <Image
                  style={styles.eyeIcon}
                  source={Images.eyeIcon}
                  resizeMode="contain"
                />
                <Text style={styles.viewCountText}>
                  {' '}
                  {this.props.data.product.weekly_views}
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

ListingsCard.propTypes = {
  data: PropTypes.shape({
    product: PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string.isRequired),
      photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
      name: PropTypes.string.isRequired,
      weekly_views: PropTypes.number.isRequired,
    }).isRequired,
    action_deadline: PropTypes.string,
    asking_price: PropTypes.number,
    defects: PropTypes.arrayOf(PropTypes.string),
    id: PropTypes.number,
    name: PropTypes.string,
    order_id: PropTypes.number,
    packaging: PropTypes.string,
    product_id: PropTypes.number,
    seller_profile_id: PropTypes.number,
    size: PropTypes.string,
    state: PropTypes.string.isRequired,
    tags: PropTypes.bool,
  }).isRequired,
  unmount: PropTypes.func.isRequired,
};

export default ListingsCard;
