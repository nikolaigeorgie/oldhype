import React, { Component } from 'react';
import { View, ScrollView, Keyboard, Animated } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../../components/Base/NavBars/SettingsNavBar/index';
import SettingsListHeader from '../../../../../components/Base/ListItems/SettingsListHeader/index';
import Avatar from '../../../../../components/Avatar/index';
import styles from './styles';
import { Scaled, Fonts } from '../../../../../themes/index';
import MaterialTextField from '../../../../../components/Base/TextInputs/MaterialTextField/index';
import BorderedButton from '../../../../../components/Base/Buttons/BorderedButton/index';
import AppleAlertModal from '../../../../../components/Base/Modals/AppleAlertModal/index';
import AlertPopup from '../../../../../components/Base/Views/AlertPopup/index';

const TEXT_INPUT_HEIGHT = Scaled.screen.height * 0.07;
const TEXT_INPUT_MARGIN_TOP = TEXT_INPUT_HEIGHT / 3;
const TEXT_INPUT_MARGIN_TOP_ERROR = TEXT_INPUT_MARGIN_TOP + 15;
const PROFILE_PIC_DIAMETER = Scaled.screen.height / 22;
const FB = 'Facebook';
const Google = 'Google';
class EditProfileScreenView extends Component {
  static shouldShowButton(id) {
    return id.includes(FB) || id.includes(Google);
  }

  constructor(props) {
    super(props);
    const showEditButton = EditProfileScreenView.shouldShowButton(props.uuid);

    this.state = {
      keyboardIsShown: false,
      showEditButton,
    };
    this.dismissKeyboard = this.dismissKeyboard.bind(this);
    this.keyboardDidShow = this.keyboardDidShow.bind(this);
    this.keyboardDidHide = this.keyboardDidHide.bind(this);
    this.handleEditAndSaveButtonPressed = this.handleEditAndSaveButtonPressed.bind(
      this,
    );
  }

  componentDidMount() {
    this.keyboardDidShowListner = Keyboard.addListener(
      'keyboardDidShow',
      this.keyboardDidShow,
    );
    this.keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      this.keyboardDidHide,
    );
  }

  componentWillUnmount() {
    this.keyboardDidShowListner.remove();
    this.keyboardDidHideListener.remove();
  }

  keyboardDidShow() {
    this.setState({ keyboardIsShown: true });
  }

  keyboardDidHide() {
    this.setState({ keyboardIsShown: false });
  }

  dismissKeyboard() {
    if (this.state.keyboardIsShown) {
      Keyboard.dismiss();
    }
  }

  handleEditAndSaveButtonPressed() {
    this.dismissKeyboard();
    this.props.handleEditAndSaveButtonPress();
  }

  render() {
    const {
      avatar,
      fullName,
      editDisabled,
      containsEdits,
      editedFullName,
      onChangeFullName,
      fullNameError,
      emailError,
      editedEmail,
      onChangeEmail,
      editedPassword,
      onChangePassword,
      passwordError,
      passwordModalVisibility,
      togglePasswordModalVisibility,
      handlePasswordConfirmation,
      onChangePasswordConfirmationText,
      passwordConfirmationValue,
      errorMessage,
      errorMessageIsVisible,
      spacerHeight,
      onRefScrollForm,
      displaySuccessAnimation,
      isProfileUpdating,
    } = this.props;
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Edit Profile"
          componentId={this.props.componentId}
          customOnPress={Keyboard.dismiss}
        />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          ref={onRefScrollForm}
          contentInsetAdjustmentBehavior="never"
        >
          <SettingsListHeader
            item={{ title: fullName, image: avatar }}
            noImage
            marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
            leftComponent={
              <Avatar
                avatar={avatar}
                height={PROFILE_PIC_DIAMETER}
                width={PROFILE_PIC_DIAMETER}
                marginRight={PROFILE_PIC_DIAMETER / 3}
              />
            }
            rightComponent={
              this.state.showEditButton ? null : (
                <BorderedButton
                  title={editDisabled ? 'EDIT' : 'SAVE'}
                  onPress={this.handleEditAndSaveButtonPressed}
                  buttonStyle={[
                    styles.editButton,
                    !this.props.editDisabled && styles.hideBorder,
                  ]}
                  textStyle={styles.editButtonText}
                  disabled={
                    (!editDisabled && !containsEdits) ||
                    (!editDisabled && editDisabled)
                  }
                />
              )
            }
          />
          <View style={styles.textFieldContainer}>
            <MaterialTextField
              width="100%"
              placeholder="Full Name"
              height={TEXT_INPUT_HEIGHT}
              value={editedFullName}
              onChangeText={onChangeFullName}
              label="Full Name"
              editable={!editDisabled}
              disabled={editDisabled}
              warningText={fullNameError}
              fontFamily={Fonts.type.medium}
              fontSize={Scaled.fontSize.h8}
            />
            <MaterialTextField
              marginTop={
                fullNameError
                  ? TEXT_INPUT_MARGIN_TOP_ERROR
                  : TEXT_INPUT_MARGIN_TOP
              }
              width="100%"
              placeholder="Email"
              height={TEXT_INPUT_HEIGHT}
              value={editedEmail}
              onChangeText={onChangeEmail}
              label="Email"
              editable={!editDisabled}
              disabled={editDisabled}
              warningText={emailError}
              fontFamily={Fonts.type.medium}
              fontSize={Scaled.fontSize.h8}
            />
            <MaterialTextField
              marginTop={
                emailError ? TEXT_INPUT_MARGIN_TOP_ERROR : TEXT_INPUT_MARGIN_TOP
              }
              width="100%"
              placeholder="Password"
              secureTextEntry
              height={TEXT_INPUT_HEIGHT}
              value={editedPassword}
              onChangeText={onChangePassword}
              label="Password"
              editable={!editDisabled}
              disabled={editDisabled}
              warningText={passwordError}
              fontFamily={Fonts.type.medium}
              fontSize={Scaled.fontSize.h8}
            />
            <AppleAlertModal
              closeModal={togglePasswordModalVisibility}
              modalVisibility={passwordModalVisibility}
            >
              <AlertPopup
                headerText="Authentication"
                headerSubtitleText="Please enter your password to confirm changes."
                cancelPressed={togglePasswordModalVisibility}
                confirmPressed={handlePasswordConfirmation}
                hasTextInput
                onChangeText={onChangePasswordConfirmationText}
                textInputValue={passwordConfirmationValue}
                errorMessage={errorMessage}
                errorMessageIsVisible={errorMessageIsVisible}
                displaySuccessAnimation={displaySuccessAnimation}
                isProfileUpdating={isProfileUpdating}
              />
            </AppleAlertModal>
          </View>
          <Animated.View style={{ height: spacerHeight }} />
        </ScrollView>
      </View>
    );
  }
}

EditProfileScreenView.defaultProps = {
  isProfileUpdating: false,
  displaySuccessAnimation: false,
};

EditProfileScreenView.propTypes = {
  uuid: PropTypes.string.isRequired,
  fullName: PropTypes.string.isRequired,
  editedEmail: PropTypes.string.isRequired,
  editedFullName: PropTypes.string.isRequired,
  editedPassword: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  onChangeFullName: PropTypes.func.isRequired,
  onChangeEmail: PropTypes.func.isRequired,
  onChangePassword: PropTypes.func.isRequired,
  handleEditAndSaveButtonPress: PropTypes.func.isRequired,
  editDisabled: PropTypes.bool.isRequired,
  containsEdits: PropTypes.bool.isRequired,
  passwordModalVisibility: PropTypes.bool.isRequired,
  errorMessageIsVisible: PropTypes.bool.isRequired,
  displaySuccessAnimation: PropTypes.bool,
  isProfileUpdating: PropTypes.bool,
  togglePasswordModalVisibility: PropTypes.func.isRequired,
  handlePasswordConfirmation: PropTypes.func.isRequired,
  onChangePasswordConfirmationText: PropTypes.func.isRequired,
  passwordConfirmationValue: PropTypes.string.isRequired,
  passwordError: PropTypes.string.isRequired,
  emailError: PropTypes.string.isRequired,
  fullNameError: PropTypes.string.isRequired,
  errorMessage: PropTypes.string.isRequired,
  spacerHeight: PropTypes.shape({
    _value: PropTypes.number.isRequired,
  }).isRequired,
  onRefScrollForm: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default EditProfileScreenView;
