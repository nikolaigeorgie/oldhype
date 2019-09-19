import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

import Lottie from 'react-lottie';
import * as HloaderData from './hloader.json';

export default class HLoader extends PureComponent {
  render() {
    const options = {
      loop: true,
      autoplay: true,
      animationData: HloaderData,
    };

    return (
      <Lottie
        options={options}
        height={this.props.height}
        width={this.props.width}
      />
    );
  }
}

HLoader.propTypes = {
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};
