import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import Loader from '../../../components/Loading/Loader/Loader';

import './LightButton.css';

export default class LightButton extends PureComponent {
  render() {
    return (
      <div className="lb-container">
        {this.props.loading && <div className='lottie-loader'><Loader height={30} width={30} /></div>}
        <input
          id={this.props.id}
          type={this.props.type}
          className='LightButton'
          value={this.props.loading ? '' : this.props.value}
          onClick={this.props.onClick}
        />
      </div>
    );
  }
}

LightButton.proptypes = {
  type: PropTypes.string,
  id: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onClick: PropTypes.string.isRequired,
  loading: PropTypes.bool,
};

LightButton.defaultProps = {
  type: 'button',
  loading: false,
};
