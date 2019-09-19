import React, { PureComponent } from 'react';
import './DarkButton.css';

export default class DarkButton extends PureComponent {
  render() {
    return <input className='DarkButton' {...this.props}/>;
  }
}

DarkButton.defaultProps = {
  type: 'button',
};
