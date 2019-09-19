import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Auth } from 'aws-amplify';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import { createUserSettings } from '../../../../redux/User/Data/actions';
import OnBoardingUsernameView from './Views';
import { usernameValidator } from '../../../../lib/utils/Validators/Validators';
import { updateCognitoAttributes } from '../../../../lib/AmplifyUtils';

class OnBoardingUsername extends Component {
  constructor(props) {
    super(props);

    this.state = {
      usernameWarningText: '',
      value: '',
      nextDisabled: true,
      isLoading: false,
    };

    this.onChangeText = this.onChangeText.bind(this);
    this.handleOnPressNext = this.handleOnPressNext.bind(this);
  }

  onChangeText(value) {
    const {
      usernameIsValid,
      usernameError: usernameWarningText,
    } = usernameValidator(value);
    this.setState({
      value,
      usernameWarningText,
      nextDisabled: !usernameIsValid,
    });
  }

  async handleOnPressNext() {
    this.setState({ isLoading: true });
    const attributes = {
      preferred_username: this.state.value,
      'custom:onboarding_status': 'BRANDS_SETUP',
    };

    try {
      const user = await Auth.currentAuthenticatedUser();
      await this.props.dispatch(createUserSettings(user.username));
      await updateCognitoAttributes(attributes, this.props.dispatch);
      this.setState({ isLoading: false });
      NavigationActions.onBoardingBrandsScreen();
    } catch (e) {
      // TODO handle error
      console.log(e, 'err');
      this.setState({ isLoading: false });
    }
  }

  render() {
    return (
      <OnBoardingUsernameView
        usernameWarningText={this.state.usernameWarningText}
        onChangeText={this.onChangeText}
        value={this.state.value}
        handleOnPressNext={this.handleOnPressNext}
        nextDisabled={this.state.nextDisabled}
        isLoading={this.state.isLoading}
      />
    );
  }
}

OnBoardingUsername.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(OnBoardingUsername);
