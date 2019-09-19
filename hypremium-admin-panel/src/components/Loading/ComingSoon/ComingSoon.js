import React, { PureComponent } from 'react';

import InfoCard from '../../Base/InfoCard/InfoCard';
import HLoader from '../HLoader/HLoader';
import ga from '../../../config/ga-config.js';

import './ComingSoon.css';

export default class ComingSoon extends PureComponent {

  render() {
    return (
      <div className='ComingSoon'>
        <InfoCard title='Coming Soon'>
          <HLoader height={300} width={300} />
        </InfoCard>
      </div>
    );
  }
}
