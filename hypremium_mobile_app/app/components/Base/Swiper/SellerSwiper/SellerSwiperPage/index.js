import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import SellerSwiperPageView from './Views';

class SellerSwiperPage extends PureComponent {
  render() {
    return <SellerSwiperPageView {...this.props} />;
  }
}

SellerSwiperPage.propTypes = {
  animation: PropTypes.number.isRequired,
  header: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  showDisclaimer: PropTypes.bool,
  swiperIndex: PropTypes.number,
  haveVisited: PropTypes.bool.isRequired,
};

SellerSwiperPage.defaultProps = {
  showDisclaimer: false,
  swiperIndex: 3,
};

export default SellerSwiperPage;
