import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import OffersHandlerView from './Views';

class OffersHandler extends PureComponent {
  render() {
    return <OffersHandlerView {...this.props} />;
  }
}

OffersHandler.propTypes = {
  highestOffer: PropTypes.number.isRequired,
  onPress: PropTypes.func.isRequired,
};

export default OffersHandler;
