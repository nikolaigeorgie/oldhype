import React, { Component } from 'react';
import {
  TouchableOpacity,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import PinAndShareButton from '../../../../navigation/PinAndShareButton/index';
import styles from './styles';
import ProductLightBox from '../../LightBoxes/LightBoxCards/ProductLightBox';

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

  renderMinPrice() {
    // TODO replace with new backend min price attribute
    if (this.props.item.listings) {
      const { listings } = this.props.item;
      const minPrice = Math.min(...listings.map(item => item.asking_price));
      return <Text style={styles.price}>${minPrice}</Text>;
    }
  }

  lightBoxOnPress() {
    this.lightBoxCard.getWrappedInstance().showProductDetails();
  }

  renderViewsForListings() {
    if (this.props.item.listings) {
      const { listings } = this.props.item;
      return (
        <View>
          {listings.length > 0 && (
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
          )}
          {!listings.length > 0 && (
            <View
              style={
                this.props.isGridView
                  ? styles.soldOutGridViewContainer
                  : styles.soldOutContainer
              }
            >
              <Text style={styles.soldOutText}>SOLD OUT</Text>
            </View>
          )}
        </View>
      );
    }
  }

  registerLightboxRef(ref) {
    this.lightBoxCard = ref;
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
                  <Text style={styles.title}>{name}</Text>
                  <View style={styles.pinAndShareContainer}>
                    <PinAndShareButton productID={id} productName={name} />
                  </View>
                </View>
              )}
            </View>
          )}
          <View style={styles.imageContainer} ref={`${this.props.item.id}item`}>
            <ProductLightBox
              ref={this.registerLightboxRef}
              product={this.props.item}
            />
          </View>
          {this.renderViewsForListings()}
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

AnimatedSearchResultsCard.propTypes = {
  isGridView: PropTypes.bool.isRequired,
  item: PropTypes.shape({
    listings: PropTypes.arrayOf(
      PropTypes.shape({
        asking_price: PropTypes.number.isRequired,
      }).isRequired,
    ).isRequired,
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default AnimatedSearchResultsCard;
