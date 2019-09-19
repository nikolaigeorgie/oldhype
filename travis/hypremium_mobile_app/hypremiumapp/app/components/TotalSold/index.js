import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import TotalSoldView from './TotalSoldView';

class TotalSold extends PureComponent {
  render() {
    return <TotalSoldView totalSold={this.props.totalSold} />;
  }
}

TotalSold.propTypes = {
  totalSold: PropTypes.number.isRequired,
};

export default TotalSold;
