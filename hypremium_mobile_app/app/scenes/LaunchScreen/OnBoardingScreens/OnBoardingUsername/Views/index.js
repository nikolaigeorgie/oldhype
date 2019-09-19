import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import OnBoardingTemplateScreen from '../../OnBoardingTemplateScreen';
import MaterialTextField from '../../../../../components/Base/TextInputs/MaterialTextField';
import WhiteButton from '../../../../../components/Base/Buttons/WhiteButton';

class OnBoardingUsernameView extends Component {
  render() {
    return (
      <View style={styles.mainContainer}>
        <OnBoardingTemplateScreen
          subHeader="Hypremium."
          navBarText="USERNAME SELECTION"
          onPressNext={this.props.handleOnPressNext}
          showBackArrow={false}
          skipVisible={false}
          disabled={this.props.nextDisabled}
          isLoading={this.props.isLoading}
          isLogo
        >
          <View style={styles.textInputContainer}>
            <MaterialTextField
              value={this.props.value}
              onChangeText={this.props.onChangeText}
              warningText={this.props.usernameWarningText}
              placeholder="Username"
              label="Choose a Username"
              refInner={this.props.registerUsernameInputRef}
            />
            <View style={styles.horizontalRule} />
            <WhiteButton
              text="NEXT"
              isLogo
              onPress={this.props.handleOnPressNext}
              isLoading={this.props.isLoading}
              disabled={this.props.nextDisabled}
            />
          </View>
        </OnBoardingTemplateScreen>
      </View>
    );
  }
}

OnBoardingUsernameView.propTypes = {
  onChangeText: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  usernameWarningText: PropTypes.string.isRequired,
  handleOnPressNext: PropTypes.func.isRequired,
  nextDisabled: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  registerUsernameInputRef: PropTypes.func.isRequired,
};

export default OnBoardingUsernameView;
