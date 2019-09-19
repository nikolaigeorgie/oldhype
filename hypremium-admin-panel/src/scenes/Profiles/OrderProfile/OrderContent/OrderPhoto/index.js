import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import './index.css';
import logo from '../../../../../assets/images/logo-with-shadow.png';

class OrderPhoto extends PureComponent {
  render() {
    const { orderPhotoUrl } = this.props;
    return (
      <div className={`order-content-item photo`}>
        <img src={orderPhotoUrl} alt={'product'} />
      </div>
    );
  }
}

OrderPhoto.defaultPropTypes = {
  orderPhotoUrl: logo,
};

OrderPhoto.propTypes = {
  orderPhotoUrl: PropTypes.string.isRequired,
};

export default OrderPhoto;
