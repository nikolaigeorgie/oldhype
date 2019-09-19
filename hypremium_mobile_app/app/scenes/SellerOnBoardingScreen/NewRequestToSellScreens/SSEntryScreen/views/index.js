import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, TextInput } from 'react-native';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import Images from '../../../../../themes/Images';
import DigitEntryInput from '../../../../../components/DigitEntryInput';
import DarkTextButton from '../../../../../components/Base/Buttons/DarkTextButton';
import reusedStyles from '../../VerifyAccountScreen/views/styles';
import styles from './styles';

const SOCIAL_SECURITY_NUMBER_LENGTH = 4;

class SSEntryScreenView extends Component {
  render() {
    return (
      <View style={reusedStyles.container}>
        <CustomNavBar
          isStripeLogo
          onPressLeft={this.props.popBack}
          leftImage={Images.backArrowIcon}
          rightImage={Images.poweredByStripe}
        />
        <View style={reusedStyles.contentWrapper}>
          <View style={reusedStyles.headerWrapper}>
            <Text style={reusedStyles.headerText}>Social Security</Text>
            <Text
              numberOfLines={3}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={reusedStyles.blurbText}
            >
              This information is not stored anywhere on our servers, and
              authentication is achieved quickly.
            </Text>
          </View>
        </View>
        <View style={styles.socialSecurityInputWrapper}>
          <View style={styles.digitEntryFlexWrapper}>
            <DigitEntryInput placeHolderText="•" data={this.props.data}>
              <TextInput
                value={this.props.inputString}
                onChangeText={this.props.digitPressed}
                keyboardType="phone-pad"
                keyboardAppearance="dark"
                maxLength={SOCIAL_SECURITY_NUMBER_LENGTH}
                ref={this.props.storeRef}
                style={styles.inputRef}
                caretHidden
                contextMenuHidden
              />
            </DigitEntryInput>
          </View>
          <View style={styles.buttonsFlexWrapper}>
            <View style={styles.buttonContainer}>
              <DarkTextButton
                disabled={this.props.disabled}
                onPress={this.props.continue}
                buttonText="Update"
              />
            </View>
          </View>
        </View>
      </View>
    );
  }
}

SSEntryScreenView.defaultProps = {
  data: '    ',
  disabled: true,
  continue: () => {},
  popBack: () => {},
};

SSEntryScreenView.propTypes = {
  data: PropTypes.string,
  disabled: PropTypes.bool,
  continue: PropTypes.func,
  popBack: PropTypes.func,
  inputString: PropTypes.string.isRequired,
  storeRef: PropTypes.func.isRequired,
  digitPressed: PropTypes.func.isRequired,
};

export default SSEntryScreenView;
