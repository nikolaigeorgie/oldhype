import React, { PureComponent } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  Keyboard,
  TouchableWithoutFeedback,
  ActionSheetIOS,
  Animated,
} from 'react-native';
import PropTypes from 'prop-types';
import ImagePicker from 'react-native-image-crop-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import NewLaunchScreenNavBar from '../../../../components/Base/NavBars/LaunchScreenNavBar';
import MaterialTextField from '../../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../../components/Base/Buttons/WhiteButton';
import { reportError } from '../../../../redux/Errors/actions';
import {
  getCurrentUserAttributes,
  refreshAuthStatus,
  finishAuthFlow,
} from '../../../../lib/AmplifyUtils';
import {
  uploadUserAvatar,
  updateUserAvatar,
  updateUserSignUpAttributes,
} from '../../../../redux/User/Data/actions';
import { fetchFeatures } from '../../../../redux/Inventory/Features/actions';
import { fetchReleases } from '../../../../redux/Inventory/Releases/actions';
import { loadCoreData } from '../../../../redux/store/bulk-loaders';
import { configureCrashlytics } from '../../../../lib/utils/UserUtils';
import {
  fullNameValidator,
  usernameValidator,
  validateConfirmPassword,
  validateEmail,
  validatePassword,
} from '../../../../lib/utils/Validators/Validators';
import SpinningCircleLoader from '../../../../components/Lottie/SpinningCircleLoader';
import { Images, Scaled } from '../../../../themes';
import styles from './styles';

const MATERIAL_TEXTFIELD_HEIGHT = Scaled.screen.width * 0.14;
const MATERIAL_TEXTFIELD_MARGIN_BOTTOM = Scaled.screen.width * 0.07;

class NewSignUpEmailScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      avatarSource: null,
      email: '',
      fullName: '',
      username: '',
      password: '',
      confirmPassword: '',
      emailError: '',
      fullNameError: '',
      usernameError: '',
      passwordError: '',
      confirmPasswordError: '',
      emailIsValid: false,
      fullNameIsValid: false,
      usernameIsValid: false,
      passwordIsValid: false,
      confirmPasswordIsValid: false,
      loading: false,
      avatarUploading: false,
      showImage: false,
    };

    this.createAccountPressed = this.createAccountPressed.bind(this);
    this.chooseProfileImage = this.chooseProfileImage.bind(this);
    this.uploadAvatar = this.uploadAvatar.bind(this);

    this.onChangeEmail = this.onChangeEmail.bind(this);
    this.onChangeFullName = this.onChangeFullName.bind(this);
    this.onChangeConfirmPassword = this.onChangeConfirmPassword.bind(this);
    this.onChangeUsername = this.onChangeUsername.bind(this);
    this.onChangePassword = this.onChangePassword.bind(this);
    this.finishUploading = this.finishUploading.bind(this);
  }

  onChangeEmail(email) {
    const { emailIsValid, emailError } = validateEmail(email);
    this.setState({ email, emailIsValid, emailError });
  }

  onChangeFullName(fullName) {
    const { fullNameIsValid, fullNameError } = fullNameValidator(
      fullName.trim(),
    );
    this.setState({ fullName, fullNameIsValid, fullNameError });
  }

  onChangeUsername(username) {
    const { usernameIsValid, usernameError } = usernameValidator(
      username.trim(),
    );
    this.setState({ username, usernameIsValid, usernameError });
  }

  onChangePassword(password) {
    const { passwordError, passwordIsValid } = validatePassword(password);
    this.setState({ password, passwordError, passwordIsValid }, () => {
      if (this.state.confirmPassword !== '' || password === '') {
        this.onChangeConfirmPassword(this.state.confirmPassword);
      }
    });
  }

  onChangeConfirmPassword(confirmPassword) {
    const {
      confirmPasswordError,
      confirmPasswordIsValid,
    } = validateConfirmPassword(this.state.password, confirmPassword);
    this.setState({
      confirmPassword,
      confirmPasswordError,
      confirmPasswordIsValid,
    });
  }

  createAccountPressed() {
    const { dispatch } = this.props;
    if (this.state.loading) return;
    this.setState({ loading: true }, async () => {
      try {
        const {
          password,
          username,
          email,
          fullName,
          avatarSource,
        } = this.state;
        const source = (avatarSource || { iphone: '' }).iphone;
        const { username: id } = await getCurrentUserAttributes();
        await Promise.all([
          dispatch(updateUserAvatar(id, source)),
          finishAuthFlow(password, {
            email,
            preferred_username: username.toLowerCase(),
            name: fullName,
          }),
          dispatch(
            updateUserSignUpAttributes(
              id,
              username.toLowerCase(),
              fullName,
              email,
            ),
          ),
          configureCrashlytics(username, email, id),
          dispatch(refreshAuthStatus()),
        ]);
        // TODO REMOVE CORE DATA LOAD WHEN SDK IS FIXED
        await dispatch(loadCoreData());
        NavigationActions.onBoardingBrandsScreen();
      } catch (err) {
        this.setState({ loading: false });
        await dispatch(reportError(err.message));
      }
    });
  }

  isSubmitButtonDisabled() {
    return !(
      this.state.passwordIsValid &&
      this.state.confirmPasswordIsValid &&
      this.state.usernameIsValid &&
      this.state.fullNameIsValid &&
      this.state.emailIsValid
    );
  }

  async uploadAvatar(image) {
    this.setState({ avatarUploading: true, showImage: true });
    try {
      const { iphone } = await this.props.dispatch(
        uploadUserAvatar(image.data),
      );
      const source = { iphone };
      this.setState({ avatarSource: source });
    } catch (error) {
      await this.props.dispatch(reportError(error));
      this.setState({ showImage: false, avatarUploading: false });
    }
  }

  finishUploading() {
    this.setState({ avatarUploading: false });
  }

  usePhotoGallery() {
    ImagePicker.openPicker({
      width: 200,
      height: 200,
      includeBase64: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
      cropping: true,
    }).then(this.uploadAvatar);
  }

  useCamera() {
    ImagePicker.openCamera({
      width: 200,
      height: 200,
      includeBase64: true,
      cropperCircleOverlay: true,
      mediaType: 'photo',
      cropping: true,
    }).then(this.uploadAvatar);
  }

  chooseProfileImage() {
    const options = {
      options: ['Use Camera', 'Open Photo Gallery', 'Cancel'],
      cancelButtonIndex: 2,
      title: 'Select Profile Image',
    };

    ActionSheetIOS.showActionSheetWithOptions(options, result => {
      switch (result) {
        case 0:
          this.useCamera();
          break;
        case 1:
          this.usePhotoGallery();
          break;
        default:
          break;
      }
    });
  }

  renderAvatar() {
    const { showImage } = this.state;
    if (showImage) {
      return (
        <View style={styles.avatarContainer}>
          {this.state.avatarSource !== null && (
            <Animated.Image
              style={styles.userImage}
              source={{ uri: this.state.avatarSource.iphone }}
              onLoadEnd={this.finishUploading}
            />
          )}
        </View>
      );
    }

    return (
      <Image
        source={Images.plusTabIconSelected}
        style={styles.plusImage}
        resizeMode="contain"
      />
    );
  }

  render() {
    const {
      email,
      emailError,
      fullName,
      fullNameError,
      username,
      usernameError,
      password,
      passwordError,
      confirmPassword,
      confirmPasswordError,
      avatarUploading,
      showImage,
    } = this.state;

    return (
      <KeyboardAwareScrollView
        keyboardDismissMode="interactive"
        extraScrollHeight={150}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={styles.wrapper}>
            <NewLaunchScreenNavBar text="SIGN UP" showBackArrow={false} />
            <Animated.View style={[styles.containerView]}>
              <Animated.View style={styles.addImageContainer}>
                <TouchableOpacity
                  style={styles.touchableCircle}
                  onPress={this.chooseProfileImage}
                >
                  <Animated.View style={styles.circleView}>
                    {avatarUploading && <SpinningCircleLoader isDark />}
                    {this.renderAvatar()}
                  </Animated.View>
                </TouchableOpacity>
                {!showImage && (
                  <TouchableWithoutFeedback onPress={this.chooseProfileImage}>
                    <Text style={styles.imageTextBlurb}>
                      Add a profile picture.
                    </Text>
                  </TouchableWithoutFeedback>
                )}
              </Animated.View>
              <View style={{ flex: 6 }}>
                <View style={styles.textFieldsContainer}>
                  <MaterialTextField
                    placeholder="Email"
                    keyboardType="email-address"
                    warningText={emailError}
                    fontSize={Scaled.fontSize.h8}
                    marginBottom={MATERIAL_TEXTFIELD_MARGIN_BOTTOM}
                    autoCorrect={false}
                    autoCapitalize="none"
                    height={MATERIAL_TEXTFIELD_HEIGHT}
                    value={email}
                    onChangeText={this.onChangeEmail}
                    rightImage={emailError ? Images.xIcon : null}
                    rightImageTintedColor="#ff0033"
                    rightImageShadedColor="rgba(0,0,0,0.0)"
                    returnKeyType="next"
                    onSubmitEditing={() =>
                      this.fullNameField.refs.fullNameFieldRef.focus()
                    }
                  />
                  <MaterialTextField
                    ref={ref => {
                      this.fullNameField = ref;
                    }}
                    refInner="fullNameFieldRef"
                    placeholder="Full Name"
                    warningText={fullNameError}
                    autoCapitalize="words"
                    marginBottom={MATERIAL_TEXTFIELD_MARGIN_BOTTOM}
                    height={MATERIAL_TEXTFIELD_HEIGHT}
                    fontSize={Scaled.fontSize.h8}
                    value={fullName}
                    onChangeText={this.onChangeFullName}
                    returnKeyType="next"
                    onSubmitEditing={() =>
                      this.usernameField.refs.usernameFieldRef.focus()
                    }
                  />
                  <MaterialTextField
                    ref={ref => {
                      this.usernameField = ref;
                    }}
                    autoCorrect={false}
                    refInner="usernameFieldRef"
                    placeholder="Username"
                    warningText={usernameError}
                    autoCapitalize="none"
                    marginBottom={MATERIAL_TEXTFIELD_MARGIN_BOTTOM}
                    fontSize={Scaled.fontSize.h8}
                    height={MATERIAL_TEXTFIELD_HEIGHT}
                    value={username}
                    onChangeText={this.onChangeUsername}
                    rightImage={usernameError ? Images.xIcon : null}
                    rightImageTintedColor="#ff0033"
                    rightImageShadedColor="rgba(0,0,0,0.0)"
                    returnKeyType="next"
                    onSubmitEditing={() =>
                      this.passwordField.refs.passwordFieldRef.focus()
                    }
                  />
                  <MaterialTextField
                    ref={ref => {
                      this.passwordField = ref;
                    }}
                    autoCorrect={false}
                    refInner="passwordFieldRef"
                    placeholder="Password"
                    marginBottom={MATERIAL_TEXTFIELD_MARGIN_BOTTOM}
                    fontSize={Scaled.fontSize.h8}
                    height={MATERIAL_TEXTFIELD_HEIGHT}
                    value={password}
                    warningText={passwordError}
                    onChangeText={this.onChangePassword}
                    returnKeyType="next"
                    secureTextEntry
                    rightImage={passwordError ? Images.xIcon : null}
                    rightImageTintedColor="#ff0033"
                    rightImageShadedColor="rgba(0,0,0,0.0)"
                    onSubmitEditing={() =>
                      this.confirmPasswordField.refs.confirmPasswordFieldRef.focus()
                    }
                  />
                  <MaterialTextField
                    ref={ref => {
                      this.confirmPasswordField = ref;
                    }}
                    autoCorrect={false}
                    refInner="confirmPasswordFieldRef"
                    placeholder="Confirm Password"
                    warningText={confirmPasswordError}
                    marginBottom={MATERIAL_TEXTFIELD_MARGIN_BOTTOM}
                    fontSize={Scaled.fontSize.h8}
                    height={MATERIAL_TEXTFIELD_HEIGHT}
                    rightImage={confirmPasswordError ? Images.xIcon : null}
                    rightImageTintedColor="#ff0033"
                    rightImageShadedColor="rgba(0, 0, 0, 0.0)"
                    value={confirmPassword}
                    onChangeText={this.onChangeConfirmPassword}
                    returnKeyType="join"
                    secureTextEntry
                    onSubmitEditing={
                      !this.isSubmitButtonDisabled && this.createAccountPressed
                    }
                  />
                  <View style={styles.whiteButtonContainer}>
                    <WhiteButton
                      text="SIGN UP"
                      onPress={this.createAccountPressed}
                      isLoading={this.state.loading}
                      disabled={this.isSubmitButtonDisabled()}
                    />
                  </View>
                </View>
              </View>
            </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAwareScrollView>
    );
  }
}

NewSignUpEmailScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(NewSignUpEmailScreen);
