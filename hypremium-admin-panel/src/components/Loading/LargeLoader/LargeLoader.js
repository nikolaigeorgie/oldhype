import React, { PureComponent } from 'react';

import HLoader from '../HLoader/HLoader';
import './LargeLoader.css';

export default class LargeLoader extends PureComponent {
  render() {
    return (
      <div className='LargeLoader'>
        <HLoader height={300} width={300} />
      </div>
    );
  }
}
