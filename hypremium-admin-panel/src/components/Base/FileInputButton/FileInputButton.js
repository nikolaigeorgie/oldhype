import React, { PureComponent } from 'react';
import './FileInputButton.css';

export default class FileInputButton extends PureComponent {
  render() {
    return <input className='FileInputButton' {...this.props}/>;
  }
}

FileInputButton.defaultProps = {
  type: 'file',
};
