import React, { PureComponent } from 'react';
import { Auth } from 'aws-amplify';

import InfoCard from '../Base/InfoCard/InfoCard';
import LightButton from '../Base/LightButton/LightButton';

import './UnauthorizedUserPopUp.css';

export default class UnauthorizedUserPopUp extends PureComponent {
  signOut = () => {
    Auth.signOut();
    window.location.reload();
  }

  render() {
    return (
      <div className='UnauthorizedUserPopUp'>
        <InfoCard title='Error'>
          Unauthorized User Login Attempt
          <LightButton value='Exit' onClick={this.signOut} id='uup-button'/>
        </InfoCard>
      </div>
    );
  }
}
