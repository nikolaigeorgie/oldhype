import React, { PureComponent } from 'react';
import { View, Dimensions, TouchableOpacity, Image } from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../../themes/Images';
import styles from './styles';
import HistoricalPrices from '../../../../HistoricalPrices';

const { height: DEVICE_HEIGHT, width: DEVICE_WIDTH } = Dimensions.get('window');

class GraphModalLightBox extends PureComponent {
  renderGraph() {
    const { horizontalPercent, verticalPercent, productId } = this.props;
    const DERIVED_HEIGHT = verticalPercent
      ? DEVICE_HEIGHT * verticalPercent
      : DEVICE_HEIGHT;
    const DERIVED_WIDTH = horizontalPercent
      ? DEVICE_WIDTH * horizontalPercent
      : DEVICE_WIDTH;

    return (
      <View
        style={[
          {
            width: DERIVED_WIDTH,
            height: DERIVED_HEIGHT,
          },
          styles.modal,
        ]}
      >
        <TouchableOpacity onPress={this.props.closeModal}>
          <Image source={Images.xIcon} style={styles.xIcon} />
        </TouchableOpacity>
        <HistoricalPrices
          lastSoldPrice={this.props.lastSoldPrice}
          productId={productId}
        />
      </View>
    );
  }

  render() {
    return this.renderGraph();
  }
}

GraphModalLightBox.propTypes = {
  horizontalPercent: PropTypes.number.isRequired,
  verticalPercent: PropTypes.number.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
  closeModal: PropTypes.func.isRequired,
};

export default GraphModalLightBox;
