import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import * as Animatable from 'react-native-animatable';
import RelatedProducts from '../../../../../Lists/RelatedProducts/index';
import HistoricalPrices from '../../../../../../HistoricalPrices/index';
import styles from './styles';

class BottomDetails extends Component {
  render() {
    const {
      subcategoryId,
      brandId,
      height,
      isRelatedProducts,
      disableScrolling,
      enableScrolling,
      lastSoldPrice,
      isMounted,
      productId,
    } = this.props;
    return (
      <View style={[styles.container, { height }]}>
        {!this.props.showPriceConfirmation && (
          <View style={styles.bottomContainer}>
            <Animatable.View
              style={[
                styles.chartDetailsContainer,
                { opacity: isMounted ? 1 : 0 },
              ]}
              duration={500}
              ref={ref => {
                this.priceTrendView = ref;
              }}
            >
              <HistoricalPrices
                disableScrolling={disableScrolling}
                enableScrolling={enableScrolling}
                lastSoldPrice={lastSoldPrice}
                productId={productId}
              />
            </Animatable.View>
            <Animatable.View
              ref={ref => {
                this.relatedProductsView = ref;
              }}
              style={[
                styles.relatedProductsContainer,
                {
                  flex: isRelatedProducts ? 0.2 : 1.2,
                  opacity: isMounted ? 1 : 0,
                },
              ]}
            >
              {!isRelatedProducts && (
                <RelatedProducts
                  subcategoryId={subcategoryId}
                  brandId={brandId}
                />
              )}
            </Animatable.View>
          </View>
        )}
      </View>
    );
  }
}

BottomDetails.propTypes = {
  productId: PropTypes.number.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  showPriceConfirmation: PropTypes.bool,
  subcategoryId: PropTypes.number.isRequired,
  brandId: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  isRelatedProducts: PropTypes.bool.isRequired,
  disableScrolling: PropTypes.func.isRequired,
  enableScrolling: PropTypes.func.isRequired,
  isMounted: PropTypes.bool.isRequired,
};

BottomDetails.defaultProps = {
  showPriceConfirmation: false,
};
export default BottomDetails;
