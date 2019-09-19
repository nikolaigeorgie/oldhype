import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import SellerSwiperView from './Views';

class SellerSwiper extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      swiperIndex: 0,
    };

    this.handleIndexChange = this.handleIndexChange.bind(this);
  }

  handleIndexChange(index) {
    this.setState({ swiperIndex: index });
  }

  render() {
    return (
      <SellerSwiperView
        {...this.props}
        contentInsetAdjustmentBehavior="never"
        swiperIndex={this.state.swiperIndex}
        handleIndexChange={this.handleIndexChange}
      />
    );
  }
}

SellerSwiper.propTypes = {
  pages: PropTypes.arrayOf(
    PropTypes.shape({
      animation: PropTypes.number.isRequired,
      header: PropTypes.string.isRequired,
      body: PropTypes.string.isRequired,
      showDisclaimer: PropTypes.bool,
    }),
  ).isRequired,
  haveVisited: PropTypes.bool.isRequired,
};

export default SellerSwiper;
