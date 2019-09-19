import React, { Component } from 'react';
import PropTypes from 'prop-types';
import ProfileOffersScreenView from './ProfileOffersScreenView/index';

class ProfileOffersScreen extends Component {
  render() {
    return (
      <ProfileOffersScreenView
        startOnSentTab={this.props.startOnSentTab}
        componentId={this.props.componentId}
      />
    );
  }
}

ProfileOffersScreen.defaultProps = {
  startOnSentTab: false,
};

ProfileOffersScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  startOnSentTab: PropTypes.bool,
};

export default ProfileOffersScreen;
