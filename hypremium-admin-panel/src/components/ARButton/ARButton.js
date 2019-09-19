import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';

import Approve from 'react-icons/lib/ti/tick';
import Reject from 'react-icons/lib/ti/times';

import './ARButton.css';

export default class ARButton extends PureComponent {
  render() {
    return (
      <span className='ARButton' id={this.props.id}>
        <div className='arb-button' onClick={this.props.onAccept}><Approve/></div>
        <div className='arb-button' onClick={this.props.onReject}><Reject/></div>
      </span>
    );
  }
}

ARButton.propTypes = {
  id: PropTypes.string,
  onAccept: PropTypes.func.isRequired,
  onReject: PropTypes.func.isRequired,
};

ARButton.defaultProps = {
  id: '',
};
