import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import PriceSliderView from './Views/PriceSliderView';

class PriceSlider extends PureComponent {
  render() {
    return (
      <PriceSliderView
        priceRange={this.props.priceRange}
        onValuesChange={this.props.onValuesChange}
        disableScroll={this.props.disableScroll}
        enableScroll={this.props.enableScroll}
      />
    );
  }
}

PriceSlider.propTypes = {
  priceRange: PropTypes.shape({
    min: PropTypes.number,
    max: PropTypes.number,
  }).isRequired,
  onValuesChange: PropTypes.func.isRequired,
  disableScroll: PropTypes.func.isRequired,
  enableScroll: PropTypes.func.isRequired,
};

export default PriceSlider;
