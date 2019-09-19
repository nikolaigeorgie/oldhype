import React, { PureComponent } from 'react';
import {
  View,
  Animated,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';
import PropTypes from 'prop-types';
import Images from '../../../../../themes/Images';
import styles from './styles';
import HistoricalPrices from '../../../../HistoricalPrices';

const { height: DEVICE_HEIGHT, width: DEVICE_WIDTH } = Dimensions.get('window');
const POST_ANIMATION_TIMEOUT = 280;
const MODAL_ANIMATION_VELOCITY = 4;
const MODAL_ANIMATION_TENSION = 2;
const MODAL_DID_MOUNT_VALUE = 0;

class GraphModalLightBox extends PureComponent {
  constructor(props) {
    super(props);
    const { verticalPercent } = this.props;
    const CALCULATED_OFFSET = DEVICE_HEIGHT * verticalPercent * 2;
    const yOffSet = verticalPercent ? CALCULATED_OFFSET : DEVICE_HEIGHT;
    this.yOffSet = yOffSet;
    this.bounceValue = new Animated.Value(yOffSet);
    this.closeGraphModal = this.closeGraphModal.bind(this);
  }

  componentDidMount() {
    Animated.spring(this.bounceValue, {
      velocity: MODAL_ANIMATION_VELOCITY,
      tension: MODAL_ANIMATION_TENSION,
      toValue: MODAL_DID_MOUNT_VALUE,
    }).start();
  }

  closeGraphModal() {
    setTimeout(() => {
      this.props.onModalHide();
    }, POST_ANIMATION_TIMEOUT);
    Animated.spring(this.bounceValue, {
      velocity: MODAL_ANIMATION_VELOCITY,
      tension: MODAL_ANIMATION_TENSION,
      toValue: this.yOffSet,
    }).start();
  }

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
        <TouchableOpacity onPress={this.closeGraphModal}>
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
    return (
      <View style={styles.container}>
        <Animated.View
          style={{ transform: [{ translateY: this.bounceValue }] }}
        >
          {this.renderGraph()}
          <View style={styles.bottomPadding} />
        </Animated.View>
      </View>
    );
  }
}

GraphModalLightBox.propTypes = {
  horizontalPercent: PropTypes.number.isRequired,
  verticalPercent: PropTypes.number.isRequired,
  onModalHide: PropTypes.func.isRequired,
  lastSoldPrice: PropTypes.number.isRequired,
  productId: PropTypes.number.isRequired,
};

export default GraphModalLightBox;
