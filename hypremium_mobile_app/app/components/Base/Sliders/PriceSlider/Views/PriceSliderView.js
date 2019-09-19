import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import CustomMarker from './Marker';
import { Colors, Scaled } from '../../../../../themes';
import styles from './styles';

class PriceSliderView extends PureComponent {
  render() {
    return (
      <View style={styles.container}>
        <MultiSlider
          values={[this.props.priceRange.min, this.props.priceRange.max]}
          sliderLength={Scaled.screen.width / 1.2}
          onValuesChange={this.props.onValuesChange}
          min={20}
          max={99999}
          step={5}
          allowOverlap
          customMarker={CustomMarker}
          containerStyle={{
            marginTop: '5%',
          }}
          touchDimensions={{
            height: Scaled.screen.width / 20,
            width: Scaled.screen.width / 20,
            slipDisplacement: 100,
          }}
          selectedStyle={{
            backgroundColor: Colors.black,
            height: Scaled.screen.width * 0.02,
          }}
          unselectedStyle={{
            backgroundColor: Colors.HLighterGray,
            height: Scaled.screen.width * 0.02,
            borderRadius: Scaled.screen.width * 0.01,
          }}
          onValuesChangeStart={this.props.disableScroll}
          onValuesChangeFinish={this.props.enableScroll}
        />
        <View style={styles.minMaxContainer}>
          <Text style={styles.priceText}>$20</Text>
          <Text style={styles.priceText}>$10000</Text>
        </View>
      </View>
    );
  }
}

PriceSliderView.propTypes = {
  onValuesChange: PropTypes.func.isRequired,
  priceRange: PropTypes.shape({
    min: PropTypes.number,
    max: PropTypes.number,
  }).isRequired,
  disableScroll: PropTypes.func.isRequired,
  enableScroll: PropTypes.func.isRequired,
};

export default PriceSliderView;
