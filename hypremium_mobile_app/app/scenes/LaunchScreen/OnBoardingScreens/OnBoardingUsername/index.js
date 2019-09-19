import React, { Component } from 'react';
import { UserService } from 'hypremium-sdk';
import PropTypes from 'prop-types';
import { Answers } from 'react-native-fabric';
import { Auth } from 'aws-amplify';
import { connect } from 'react-redux';
import { Navigation } from 'react-native-navigation';
import {
  createUserSettings,
  updateStateLocally,
} from '../../../../redux/User/Data/actions';
import OnBoardingUsernameView from './Views';
import { usernameValidator } from '../../../../lib/utils/Validators/Validators';
import { updateCognitoAttributes } from '../../../../lib/AmplifyUtils';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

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
    this.registerUsernameInputRef = this.registerUsernameInputRef.bind(this);
    Navigation.events().bindComponent(this);
  }

  // eslint-disable-next-line react/sort-comp
  componentDidAppear() {
    this.usernameInput.focus();
  }

  registerUsernameInputRef(ref) {
    this.usernameInput = ref;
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

    Answers.logSignUp('IdentityProvider', true);
    try {
      const user = await Auth.currentAuthenticatedUser();
      await this.props.dispatch(createUserSettings(user.username));
      await updateCognitoAttributes(attributes, this.props.dispatch);
      const username = this.state.value;
      const { id } = this.props;
      await this.props.dispatch(
        UserService.users.put({ id, preferred_username: username }),
      );
      this.props.dispatch(updateStateLocally({ preferred_username: username }));
      this.setState({ isLoading: false });
      Navigation.setStackRoot(this.props.componentId, {
        component: {
          name: Routes.OnBoardingBrands,
        },
      });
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
        registerUsernameInputRef={this.registerUsernameInputRef}
        isLoading={this.state.isLoading}
      />
    );
  }
}

OnBoardingUsername.propTypes = {
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  id: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(OnBoardingUsername);
