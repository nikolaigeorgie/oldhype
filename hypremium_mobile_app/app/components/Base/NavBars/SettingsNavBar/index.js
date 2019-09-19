import React, { PureComponent } from 'react';
import { TouchableOpacity, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { Images, Scaled } from '../../../../themes';
import ClearHeader from '../../../ClearHeader';
import styles from './styles';
import darkStyles from './styles.darkStyles';
import ApplicationStyles from '../../../../themes/ApplicationStyles';

class SettingsNavBar extends PureComponent {
  constructor(props) {
    super(props);
    this.handleOnPress = this.handleOnPress.bind(this);
    this.styles = props.darkMode ? darkStyles : styles;
  }

  async handleOnPress() {
    this.props.customOnPress();
    if (this.props.isOverlay) return;
    if (this.props.isModal) {
      await Navigation.dismissModal(this.props.componentId);
    } else {
      await Navigation.pop(this.props.componentId);
    }
  }

  render() {
    return (
      <ClearHeader isDark={this.props.darkMode}>
        <View
          style={[
            this.styles.mainContainer,
            this.props.noBackArrow && {
              height: Scaled.screen.height / 11,
              paddingTop: 0,
            },

            this.props.hasShadow && ApplicationStyles.navigationBarShadow,
          ]}
        >
          {!this.props.noBackArrow && (
            <View style={this.styles.buttonsContainer}>
              <TouchableOpacity
                onPress={this.handleOnPress}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 5 }}
                style={this.styles.buttonContainer}
              >
                <Image
                  source={this.props.customLeftIcon || Images.backArrowIcon}
                  style={this.styles.buttonImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              {this.props.hasRightIcon && (
                <TouchableOpacity
                  onPress={this.props.handleRightButtonPress}
                  hitSlop={{ top: 20, bottom: 20, left: 20, right: 5 }}
                  style={this.styles.buttonContainer}
                  disabled={this.props.rightIconDisabled}
                >
                  <Image
                    source={this.props.rightIcon}
                    style={[
                      this.styles.buttonImage,
                      this.props.rightImageStyle,
                    ]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              )}
              {this.props.hasRightLogoImage && (
                <Image
                  source={Images.logoSquare}
                  style={this.styles.logoImage}
                  resizeMode="contain"
                />
              )}
            </View>
          )}
          <View
            style={[
              this.styles.headerContainer,
              { top: this.props.contentTopSpacer },
            ]}
          >
            <Text
              style={
                this.props.isLogo
                  ? ApplicationStyles.onBoardingLogo
                  : this.styles.headerText
              }
            >
              {this.props.headerText}
            </Text>
          </View>
        </View>
        {this.props.blurbText !== '' && (
          <Text
            style={[
              this.styles.blurbText,
              { top: this.props.contentTopSpacer },
            ]}
          >
            {this.props.blurbText}
          </Text>
        )}
      </ClearHeader>
    );
  }
}

SettingsNavBar.propTypes = {
  headerText: PropTypes.string.isRequired,
  customOnPress: PropTypes.func,
  customLeftIcon: PropTypes.oneOfType([
    PropTypes.string.isRequired,
    PropTypes.number.isRequired,
  ]),
  noBackArrow: PropTypes.bool,
  componentId: PropTypes.string,
  hasRightIcon: PropTypes.bool,
  rightIcon: PropTypes.oneOfType([
    PropTypes.string.isRequired,
    PropTypes.number.isRequired,
  ]),
  handleRightButtonPress: PropTypes.func,
  hasShadow: PropTypes.bool,
  isOverlay: PropTypes.bool,
  hasRightLogoImage: PropTypes.bool,
  isLogo: PropTypes.bool,
  blurbText: PropTypes.string,
  rightImageStyle: PropTypes.objectOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ),
  contentTopSpacer: PropTypes.number,
  isModal: PropTypes.bool,
  darkMode: PropTypes.bool,
  rightIconDisabled: PropTypes.bool,
};

SettingsNavBar.defaultProps = {
  isModal: false,
  customOnPress: () => {},
  customLeftIcon: '',
  noBackArrow: false,
  componentId: '',
  hasRightIcon: false,
  rightIcon: '',
  handleRightButtonPress: null,
  hasShadow: false,
  isOverlay: false,
  hasRightLogoImage: false,
  isLogo: false,
  blurbText: '',
  rightImageStyle: {},
  contentTopSpacer: 0,
  darkMode: false,
  rightIconDisabled: false,
};

export default SettingsNavBar;
