import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import RelatedProducts from '../../../../../Lists/RelatedProducts/index';
import HistoricalPrices from '../../../../../../HistoricalPrices/index';
import styles from './styles';

class BottomDetails extends Component {
  render() {
    const {
      subcategoryId,
      brandId,
      height,
      disableScrolling,
      enableScrolling,
      lastSoldPrice,
    } = this.props;
    return (
      <Animated.View
        style={[
          styles.container,
          { height, opacity: this.props.bottomDetailsOpacity },
        ]}
      >
        {!this.props.showPriceConfirmation && (
          <View style={styles.bottomContainer}>
            <View style={[styles.chartDetailsContainer]}>
              <HistoricalPrices
                disableScrolling={disableScrolling}
                enableScrolling={enableScrolling}
                lastSoldPrice={lastSoldPrice}
                productId={this.props.productId}
              />
            </View>
            <View style={styles.relatedProductsContainer}>
              <RelatedProducts
                componentId={this.props.componentId}
                subcategoryId={subcategoryId}
                brandId={brandId}
              />
            </View>
          </View>
        )}
      </Animated.View>
    );
  }
}

BottomDetails.propTypes = {
  lastSoldPrice: PropTypes.number.isRequired,
  showPriceConfirmation: PropTypes.bool,
  subcategoryId: PropTypes.number.isRequired,
  brandId: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  disableScrolling: PropTypes.func.isRequired,
  enableScrolling: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  productId: PropTypes.number.isRequired,
  bottomDetailsOpacity: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
};

BottomDetails.defaultProps = {
  showPriceConfirmation: false,
};
export default BottomDetails;
