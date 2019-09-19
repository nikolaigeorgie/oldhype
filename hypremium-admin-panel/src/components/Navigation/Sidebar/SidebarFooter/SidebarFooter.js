import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import { Auth } from 'aws-amplify';
import { withAuthenticator } from 'aws-amplify-react';
import { withRouter } from 'react-router-dom';
import SignOut from 'react-icons/lib/go/sign-out';
import Account from 'react-icons/lib/md/account-circle';

import './SidebarFooter.css';

class SidebarFooter extends Component {
  signOut = () => {
    const proceed = window.confirm('Are you sure you want to sign out?');
    if (proceed) {
      Auth.signOut().then(() => {
        this.props.history.push('/');
        window.location.reload();
      });
    }
  }

  render() {
    return (
      <div className='SidebarFooter sb-no-select'>
        <div className='sbf-user'>
          <p>
            <span><Account/></span>
            {this.props.authData.signInUserSession.idToken.payload.preferred_username || this.props.authData.username}
          </p>
        </div>

        <section>
          <div className='sbf-button' onClick={this.signOut}>
            <span><SignOut/></span>
          </div>
          <div className={`sbf-button ${this.props.loading ? 'sbf-loading' : null}`}>
            <div><span>H.</span></div>
          </div>
        </section>

      </div>
    );
  }
}

SidebarFooter.propTypes = {
  history: PropTypes.object.isRequired,
  authData: PropTypes.object.isRequired,
};

const mapStateToProps = state => ({
  loading: state.ui.loading,
});

export default withRouter(withAuthenticator(connect(
  mapStateToProps,
  undefined,
)(SidebarFooter)));
