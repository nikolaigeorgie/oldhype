import React, { Component } from 'react';
import {
  TouchableOpacity,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../themes';
import PinAndShareButton from '../../../../navigation/PinAndShareButton/index';
import styles from './styles';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox';
import { safeImage } from '../../../../lib/utils/ImageUtils';

const { width } = Scaled.screen;
const CARD_GRID_WIDTH = width * 0.3;
const CARD_GENERAL_WIDTH = width * 0.5;

class AnimatedSearchResultsCard extends Component {
  constructor(props) {
    super(props);
    this.showProductDetails = this.showProductDetails.bind(this);
    this.registerLightboxRef = this.registerLightboxRef.bind(this);
    this.lightBoxOnPress = this.lightBoxOnPress.bind(this);
  }

  showProductDetails() {
    this.lightBoxCard.getWrappedInstance().showProductDetails();
  }

  lightBoxOnPress() {
    this.lightBoxCard.getWrappedInstance().showProductDetails();
  }

  registerLightboxRef(ref) {
    this.lightBoxCard = ref;
  }

  renderViewsForListings() {
    const { lowest_listing: lowestListing } = this.props.item;
    const isSoldOut = lowestListing === 0;
    if (!isSoldOut) {
      return (
        <View>
          {!this.props.isGridView && (
            <View style={styles.bottomPortion}>
              <TouchableOpacity
                style={styles.purchaseButton}
                onPress={this.lightBoxOnPress}
              >
                {this.renderMinPrice()}
              </TouchableOpacity>
            </View>
          )}
        </View>
      );
    }

    return (
      <View
        style={
          this.props.isGridView
            ? styles.soldOutGridViewContainer
            : styles.soldOutContainer
        }
      >
        <Text style={styles.soldOutText}>SOLD OUT</Text>
      </View>
    );
  }

  renderMinPrice() {
    const { lowest_listing: lowestListing } = this.props.item;
    return (
      <Text numberOfLines={1} style={styles.price}>
        ${lowestListing}
      </Text>
    );
  }

  render() {
    const { name, id } = this.props.item;

    const NEGATIVE_TOP_MARGIN_OFFSET = -25;
    const SPACE_BETWEEN = 13;
    const OUTER_MARGIN = 5;
    const BOTTOM_SPACING = 25;

    const { index } = this.props;
    const marginTop = index % 2 ? NEGATIVE_TOP_MARGIN_OFFSET : 0;
    const marginLeft = index % 2 ? SPACE_BETWEEN / 2 : OUTER_MARGIN;
    const marginRight = index % 2 ? OUTER_MARGIN : SPACE_BETWEEN / 2;
    const marginBottom = BOTTOM_SPACING;

    return (
      <TouchableWithoutFeedback onPress={this.showProductDetails}>
        <View
          style={
            this.props.isGridView
              ? [
                  styles.gridViewContainer,
                  { marginTop, marginLeft, marginRight, marginBottom },
                ]
              : styles.containerView
          }
        >
          {!this.props.isGridView && (
            <View
              style={
                this.props.isGridView
                  ? styles.gridViewPortion
                  : styles.topPortion
              }
            >
              {!this.props.isGridView && (
                <View style={styles.topDetailsContainer}>
                  <Text style={styles.title} numberOfLines={2}>
                    {name}
                  </Text>
                  <View style={styles.pinAndShareContainer}>
                    <PinAndShareButton productID={id} productName={name} />
                  </View>
                </View>
              )}
            </View>
          )}
          <View style={!this.props.isGridView && styles.imageContainer}>
            <ProductLightBox
              componentId={this.props.componentId}
              ref={this.registerLightboxRef}
              product={this.props.item}
              photo={safeImage(this.props.item.photos_thumb)}
              imageHeight={
                this.props.isGridView
                  ? Scaled.screen.width * 0.5
                  : Scaled.screen.width * 0.4
              }
              imageWidth={
                this.props.isGridView ? CARD_GRID_WIDTH : CARD_GENERAL_WIDTH
              }
            />
          </View>
          {this.renderViewsForListings()}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

AnimatedSearchResultsCard.defaultProps = {
  isGridView: false,
};

AnimatedSearchResultsCard.propTypes = {
  isGridView: PropTypes.bool,
  item: PropTypes.shape({
    lowest_listing: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    photos_thumb: PropTypes.arrayOf(PropTypes.string.isRequired),
    id: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default AnimatedSearchResultsCard;
