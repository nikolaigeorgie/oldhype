import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import SellerNavBarView from './Views';

class SellerNavBar extends PureComponent {
  render() {
    return <SellerNavBarView {...this.props} />;
  }
}

SellerNavBar.propTypes = {
  showBackArrow: PropTypes.bool,
  rightImage: PropTypes.number.isRequired,
  onNavigateBack: PropTypes.func.isRequired,
};

SellerNavBar.defaultProps = {
  showBackArrow: false,
};

export default SellerNavBar;
