import React, { PureComponent } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import MaterialTextField from '../../../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../../../components/Base/Buttons/WhiteButton';
import NewLaunchScreenNavBar from '../../../../../components/Base/NavBars/LaunchScreenNavBar';
import styles from './styles';

const MARGIN_WITH_NO_WARNING = 30;
const TEXT_HEIGHT = 22;
const MARGIN_WITH_WARNING = MARGIN_WITH_NO_WARNING - TEXT_HEIGHT;

class NewPasswordEntryScreenView extends PureComponent {
  render() {
    const {
      onSubmit,
      onPressBack,
      passwordValue,
      onChangePassword,
      onChangeConfirmPassword,
      confirmPasswordValue,
      warningTextPassword,
      warningTextConfirmPassword,
      passwordIsValid,
      confirmPasswordIsValid,
    } = this.props;

    return (
      <View style={styles.mainContainer}>
        <NewLaunchScreenNavBar text="FORGOT PASSWORD" onPress={onPressBack} />
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Hypremium.</Text>
        </View>
        <View style={styles.passwordsContainer}>
          <MaterialTextField
            value={passwordValue}
            onChangeText={text => onChangePassword(text)}
            secureTextEntry
            marginBottom={30}
            placeholder="New Password"
            warningText={warningTextPassword}
          />
          <MaterialTextField
            value={confirmPasswordValue}
            onChangeText={text => onChangeConfirmPassword(text)}
            secureTextEntry
            placeholder="Confirm new Password"
            warningText={warningTextConfirmPassword}
          />
        </View>
        <View style={styles.confirmButtonContainer}>
          <WhiteButton
            text="CONFIRM"
            onPress={onSubmit}
            disabled={!passwordIsValid || !confirmPasswordIsValid}
          />
        </View>
      </View>
    );
  }
}

NewPasswordEntryScreenView.propTypes = {
  passwordValue: PropTypes.string.isRequired,
  confirmPasswordValue: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onChangeConfirmPassword: PropTypes.func.isRequired,
  onChangePassword: PropTypes.func.isRequired,
  onPressBack: PropTypes.func.isRequired,
  warningTextPassword: PropTypes.string.isRequired,
  warningTextConfirmPassword: PropTypes.string.isRequired,
  passwordIsValid: PropTypes.bool.isRequired,
  confirmPasswordIsValid: PropTypes.bool.isRequired,
};

export default NewPasswordEntryScreenView;
