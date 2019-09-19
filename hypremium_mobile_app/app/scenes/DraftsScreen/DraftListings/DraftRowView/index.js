import React, { Component } from 'react';
import {
  TouchableOpacity,
  TouchableWithoutFeedback,
  Animated,
  View,
  Text,
  Alert,
} from 'react-native';
import PropTypes from 'prop-types';
import Image from 'react-native-fast-image';
import { connect } from 'react-redux';
import Swipeable from 'react-native-swipeable';
import { Navigation } from 'react-native-navigation';
import FastImage from '../../../../components/FastImage';
import { Images } from '../../../../themes';
import { deleteListing } from '../../../../redux/Inventory/Listings/actions';
import { unabbreviateSize } from '../../../../lib/utils/ProductUtils';
import styles from './styles';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { safeImage } from '../../../../lib/utils/ImageUtils';

class DraftsRowView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      animatedHeight: new Animated.Value(130),
      animatedLeft: new Animated.Value(0),
    };
    this.startNewListingFlow = this.startNewListingFlow.bind(this);
  }

  removeListing(listingId) {
    Alert.alert(
      'Are you sure?',
      'This will permanently delete your listing and cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        {
          text: 'OK',
          onPress: () => {
            this.removeListingFromBackend(listingId);
          },
        },
      ],
      { cancelable: false },
    );
  }

  removeListingFromBackend(listingId) {
    this.swipeable.recenter();
    Animated.sequence([
      Animated.timing(this.state.animatedLeft, {
        toValue: 500,
      }),
      Animated.timing(this.state.animatedHeight, {
        toValue: 0,
      }),
    ]).start();
    this.props.dispatch(deleteListing(listingId));
    this.props.onRightButtonsDeactivate();
  }

  startNewListingFlow() {
    const { accessedFromProduct, accessedFromProfile } = this.props;

    const {
      asking_price: askingPrice,
      id,
      product,
      size,
      defects: defectsArray,
      packaging,
      tags,
      photos: userPhotos,
      is_new: isNew,
    } = this.props.item;

    const newListing = {
      askingPrice,
      size,
      defectsArray,
      tags,
      packaging,
      id,
      userPhotos,
      isNew,
    };

    return Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SellItemSizes,
        options: {
          bottomTabs: { visible: false },
        },
        passProps: {
          listingDetailsInProfile: this.props.listingDetailsInProfile,
          isDraft: this.props.isDraft,
          product,
          newListing,
          accessedFromProfile,
          accessedFromProduct,
        },
      },
    });
  }

  render() {
    const { id, product, size, asking_price: askingPrice } = this.props.item;
    const { name, photos_thumb: photosThumb } = product;
    return (
      <Swipeable
        autoCloseproductRowContainer
        onRightButtonsOpenComplete={this.props.onRightButtonsActivate}
        onRightButtonsCloseComplete={this.props.onRightButtonsDeactivate}
        rightButtonWidth={35}
        onRef={ref => {
          this.swipeable = ref;
        }}
        rightButtons={[
          <Animated.View
            style={{ height: this.state.animatedHeight }}
            removeClippedSubviews
          >
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => this.removeListing(id)}
            >
              <Image source={Images.minus} style={styles.deleteButtonImage} />
            </TouchableOpacity>
          </Animated.View>,
        ]}
      >
        <Animated.View
          style={[
            styles.rowContainer,
            {
              height: this.state.animatedHeight,
              left: this.state.animatedLeft,
            },
          ]}
          removeClippedSubviews
        >
          <TouchableWithoutFeedback onPress={this.startNewListingFlow}>
            <Animated.View style={[styles.productRowView]}>
              <View style={styles.imageContainer}>
                <FastImage
                  resizeMode="contain"
                  source={{ uri: safeImage(photosThumb) }}
                  style={[styles.productImage]}
                />
              </View>
              <View style={styles.productInfoView}>
                <Text
                  style={[styles.productText, styles.productName]}
                  numberOfLines={3}
                  ellipsizeMode="tail"
                >
                  {name}
                </Text>
                <Text
                  style={[styles.productText, styles.productSize]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {unabbreviateSize(size)}
                </Text>
                <Text
                  style={[styles.productText, styles.productPrice]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  ${`${askingPrice}`}
                </Text>
              </View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </Swipeable>
    );
  }
}

DraftsRowView.defaultProps = {
  listingDetailsInProfile: '',
  isDraft: false,
};

DraftsRowView.propTypes = {
  isDraft: PropTypes.bool,
  dispatch: PropTypes.func.isRequired,
  item: PropTypes.shape({
    id: PropTypes.number,
    product: PropTypes.shape({
      name: PropTypes.string,
      photos_thumb: PropTypes.arrayOf(PropTypes.string),
    }),
    size: PropTypes.string,
    state: PropTypes.string,
    asking_price: PropTypes.number,
    photos: PropTypes.arrayOf(PropTypes.string),
    defects: PropTypes.arrayOf(PropTypes.string),
    packaging: PropTypes.string,
    tags: PropTypes.bool,
    is_new: PropTypes.bool,
  }).isRequired,
  onRightButtonsActivate: PropTypes.func.isRequired,
  onRightButtonsDeactivate: PropTypes.func.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  accessedFromProduct: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  listingDetailsInProfile: PropTypes.string,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(DraftsRowView);
