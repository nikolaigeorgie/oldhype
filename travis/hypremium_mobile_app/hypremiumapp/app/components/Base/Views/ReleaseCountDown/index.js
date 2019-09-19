import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import ReleaseCountDownView from './Views';

class ReleaseCountDown extends PureComponent {
  render() {
    return <ReleaseCountDownView endTime={this.props.endTime} />;
  }
}

ReleaseCountDown.propTypes = {
  endTime: PropTypes.string.isRequired,
};

export default ReleaseCountDown;
