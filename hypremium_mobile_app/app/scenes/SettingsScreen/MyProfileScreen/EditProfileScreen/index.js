import React, { Component } from 'react';
import { Animated, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import Intercom from 'react-native-intercom';
import EditProfileScreenView from './Views/index';
import {
  triggerHapticFeedback,
  deviceKeyboardScrollToValue,
  deviceKeyboardScrollBuffer,
} from '../../../../lib/utils/DeviceUtils';
import {
  changeCognitoPassword,
  updateCognitoAttributes,
} from '../../../../lib/AmplifyUtils/index';
import {
  fullNameValidator,
  validateEmail,
  validatePassword,
} from '../../../../lib/utils/Validators/Validators';
import { Scaled } from '../../../../themes/index';
import {
  updateStateLocally,
  updateUser,
} from '../../../../redux/User/Data/actions';

const { height } = Scaled.screen;
const PLACEHOLDER_PASSWORD = '********';
const VERBOSE_ERROR_MESSAGE =
  "2 validation errors detected: Value at 'previousPassword' failed to satisfy constraint: Member must have length greater than or equal to 6; Value at 'proposedPassword' failed to satisfy constraint: Member must have length greater than or equal to 6";
const SIMPLIFIED_MESSAGE = 'Password must be at least 8 characters long';
const DEFAULT_KEYBOARD_VALUE = 0;
const EXTRA_HEIGHT_ABOVE_KEYBOARD = height < 600 ? 5 : 25;

class EditProfileScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      editedFullName: props.fullName,
      editedEmail: props.email,
      editedPassword: PLACEHOLDER_PASSWORD,
      editDisabled: true,
      containsEdits: false,
      passwordModalVisibility: false,
      passwordConfirmationValue: '',
      passwordError: '',
      passwordIsValid: true,
      emailError: '',
      fullNameError: '',
      errorMessage: 'input invalid',
      errorMessageIsVisible: false,
      displaySuccessAnimation: false,
      isProfileUpdating: false,
    };

    this.spacerHeight = new Animated.Value(DEFAULT_KEYBOARD_VALUE);

    this.onChangeFullName = this.onChangeFullName.bind(this);
    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.handleEditAndSaveButtonPress = this.handleEditAndSaveButtonPress.bind(
      this,
    );
    this.togglePasswordModalVisibility = this.togglePasswordModalVisibility.bind(
      this,
    );
    this.handlePasswordConfirmation = this.handlePasswordConfirmation.bind(
      this,
    );
    this.onChangePasswordConfirmationText = this.onChangePasswordConfirmationText.bind(
      this,
    );
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.onRefScrollForm = this.onRefScrollForm.bind(this);
    this.triggerSuccessAnimation = this.triggerSuccessAnimation.bind(this);
  }

  componentWillMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  onChangePasswordConfirmationText(passwordConfirmationValue) {
    this.setState({
      passwordConfirmationValue,
      errorMessageIsVisible: false,
    });
  }

  onChangeFullName(editedFullName) {
    let { containsEdits } = this.state;
    if (editedFullName !== this.props.fullName) {
      containsEdits = true;
    }

    const { fullNameError } = fullNameValidator(editedFullName);
    this.setState({ editedFullName, containsEdits, fullNameError });
  }

  onChangeEmail(editedEmail) {
    let { containsEdits } = this.state;
    if (editedEmail !== this.props.email) {
      containsEdits = true;
    }

    const { emailError } = validateEmail(editedEmail);
    this.setState({ editedEmail, containsEdits, emailError });
  }

  onChangePassword(editedPassword) {
    let { containsEdits } = this.state;
    if (editedPassword !== PLACEHOLDER_PASSWORD) {
      containsEdits = true;
      const { passwordError } = validatePassword(editedPassword);
      this.setState({ passwordError });
    }

    this.setState({ editedPassword, containsEdits });
  }

  onRefScrollForm(ref) {
    this.scrollForm = ref;
  }

  /*
    On keyboard show and hide, we are doing a few things:
      1) Adding buffer space under the form to make up
      for the keyboard.
      2) Scrolling the scroll view in some direction to
      make sure the desired form piece is being shown
  */
  keyboardWillShow(event) {
    const keyboardHeight = event.endCoordinates.height;
    this.scrollToBottom(keyboardHeight);
  }

  async scrollToBottom(keyboardHeight) {
    const scrollBufferValue = deviceKeyboardScrollBuffer[height] || 220;

    const newScrollViewHeight = keyboardHeight + EXTRA_HEIGHT_ABOVE_KEYBOARD;
    const scrollToValue =
      keyboardHeight - scrollBufferValue - EXTRA_HEIGHT_ABOVE_KEYBOARD;
    Animated.spring(this.spacerHeight, {
      duration: 60,
      toValue: newScrollViewHeight,
    }).start();
    await this.scrollForm.scrollTo({
      y: scrollToValue,
      animated: true,
    });
  }

  keyboardWillHide() {
    this.scrollToTop();
  }

  async scrollToTop() {
    const scrollToValue = deviceKeyboardScrollToValue[height] || 50;
    await this.scrollForm.scrollTo({
      y: scrollToValue,
      animated: true,
    });
    Animated.spring(this.spacerHeight, {
      duration: 50,
      toValue: 0,
    }).start();
  }

  togglePasswordModalVisibility() {
    this.setState(prevState => {
      return {
        passwordModalVisibility: !prevState.passwordModalVisibility,
        errorMessageIsVisible: !prevState.passwordModalVisibility,
      };
    });
  }

  handleEditAndSaveButtonPress() {
    if (this.state.editDisabled) {
      this.setState({ editDisabled: false });
      triggerHapticFeedback();
    } else {
      this.setState({ passwordModalVisibility: true });
    }
  }

  async handlePasswordConfirmation() {
    try {
      const {
        passwordConfirmationValue,
        editedPassword,
        editedEmail,
        editedFullName,
      } = this.state;
      const newPassword =
        editedPassword === PLACEHOLDER_PASSWORD
          ? passwordConfirmationValue
          : editedPassword;
      const attributes = {
        email: editedEmail,
        name: editedFullName,
      };
      const { uuid: id } = this.props;
      await this.setState({ isProfileUpdating: true });
      await changeCognitoPassword(passwordConfirmationValue, newPassword);
      await updateCognitoAttributes(attributes, this.props.dispatch);
      const updatedUser = await this.props.dispatch(
        updateUser({ id, full_name: attributes.name, email: attributes.email }),
      );
      await this.props.dispatch(
        updateStateLocally({
          fullName: updatedUser.full_name,
          email: attributes.email,
        }),
      );

      Intercom.updateUser({
        user_id: updatedUser.id,
        name: updatedUser.full_name,
        email: updatedUser.email,
      });

      if (updatedUser.seller_profile !== null) {
        Intercom.updateUser({
          seller_profile_id: updatedUser.seller_profile.id,
          seller_profile_state: updatedUser.seller_profile.state,
        });
      }

      triggerHapticFeedback();
      this.triggerSuccessAnimation();
    } catch (e) {
      const { message } = e;
      this.setState({
        isProfileUpdating: false,
        errorMessage:
          message === VERBOSE_ERROR_MESSAGE ? SIMPLIFIED_MESSAGE : message,
        errorMessageIsVisible: true,
      });
    }
  }

  triggerSuccessAnimation() {
    this.setState({ displaySuccessAnimation: true }, () => {
      this.setState({
        passwordModalVisibility: false,
        editDisabled: true,
        containsEdits: false,
        displaySuccessAnimation: false,
        editedPassword: PLACEHOLDER_PASSWORD,
        passwordConfirmationValue: '',
        isProfileUpdating: false,
      });
    });
  }

  render() {
    return (
      <EditProfileScreenView
        uuid={this.props.uuid}
        fullName={this.props.fullName}
        componentId={this.props.componentId}
        avatar={this.props.avatar}
        editedEmail={this.state.editedEmail}
        editedFullName={this.state.editedFullName}
        editedPassword={this.state.editedPassword}
        onChangeFullName={this.onChangeFullName}
        onChangeEmail={this.onChangeEmail}
        onChangePassword={this.onChangePassword}
        handleEditAndSaveButtonPress={this.handleEditAndSaveButtonPress}
        editDisabled={this.state.editDisabled}
        containsEdits={this.state.containsEdits}
        passwordModalVisibility={this.state.passwordModalVisibility}
        togglePasswordModalVisibility={this.togglePasswordModalVisibility}
        handlePasswordConfirmation={this.handlePasswordConfirmation}
        passwordConfirmationValue={this.state.passwordConfirmationValue}
        onChangePasswordConfirmationText={this.onChangePasswordConfirmationText}
        passwordError={this.state.passwordError}
        emailError={this.state.emailError}
        fullNameError={this.state.fullNameError}
        errorMessage={this.state.errorMessage}
        errorMessageIsVisible={this.state.errorMessageIsVisible}
        spacerHeight={this.spacerHeight}
        onRefScrollForm={this.onRefScrollForm}
        displaySuccessAnimation={this.state.displaySuccessAnimation}
        isProfileUpdating={this.state.isProfileUpdating}
      />
    );
  }
}

EditProfileScreen.propTypes = {
  fullName: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  uuid: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  fullName: state.user.data.fullName,
  email: state.user.data.email,
  avatar: state.user.data.avatar,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(EditProfileScreen);
