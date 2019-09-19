import React, { PureComponent }  from 'react';

import logo from '../../../assets/images/logo-with-shadow.png';
import logoText from '../../../assets/images/title.png';

import './SignInHeader.css';

export default class SignIn extends PureComponent {
  render() {
    return (
      <div className='SignInHeader'>
        <img id='sih-logo' src={logo} alt='' />
        <img id='sih-text-logo' src={logoText} alt='' />
        <p id="sih-text">Administrator Panel</p>
      </div>
    );
  }
}
