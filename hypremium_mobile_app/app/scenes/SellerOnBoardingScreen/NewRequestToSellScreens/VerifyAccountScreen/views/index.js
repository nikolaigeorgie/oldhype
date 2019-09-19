import React, { Component } from 'react';
import { View, Text, Image } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { Images, Colors } from '../../../../../themes';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import BorderedButton from '../../../../../components/Base/Buttons/BorderedButton';

class VerifyAccountScreenView extends Component {
  render() {
    return (
      <View style={styles.container}>
        <CustomNavBar
          isStripeLogo
          onPressLeft={this.props.popBack}
          leftImage={Images.backArrowIcon}
          rightImage={Images.poweredByStripe}
        />
        <View style={styles.contentWrapper}>
          <View style={styles.headerWrapper}>
            <Text style={styles.headerText}>Verify Account</Text>
            <Text
              numberOfLines={3}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={styles.blurbText}
            >
              We work hard to help prevent fraud, but every online transaction
              still carries some risk. That’s why we recommend that all
              merchants take a proactive approach to risk management.
            </Text>
          </View>
          <View style={styles.hypremiumPhoneWrapper}>
            <Image
              source={Images.hypremiumPhone}
              style={styles.hypremiumPhone}
              resizeMode="contain"
            />
          </View>
          <View style={styles.fixedBottomModal}>
            <View style={styles.bottomModalFlexWrapper}>
              <View style={styles.bottomTextWrapper}>
                <Text style={styles.bottomModalHeader}>IDENTITY CHECK</Text>
                <Image
                  source={Images.verifySquareLogo}
                  resizeMode="contain"
                  style={styles.authImage}
                />
                <View style={styles.bottomModalBlurb}>
                  <Text
                    numberOfLines={3}
                    adjustsFontSizeToFit
                    minimumFontScale={0.7}
                    style={[styles.centerText, styles.blurbText]}
                  >
                    You must present one primary State ID which includes your
                    photo. Additionally, if you reach a high volume of sales we
                    will need the last four of your social.
                  </Text>
                </View>
              </View>
              <View style={styles.buttonContainer}>
                <BorderedButton
                  title="Continue"
                  onPress={this.props.continue}
                  buttonStyle={styles.buttonStyle}
                  textStyle={styles.buttonText}
                  selectedColor={Colors.white}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  }
}

VerifyAccountScreenView.propTypes = {
  popBack: PropTypes.func,
  skip: PropTypes.func,
  continue: PropTypes.func,
};

VerifyAccountScreenView.defaultProps = {
  popBack: () => {},
  skip: () => {},
  continue: () => {},
};

export default VerifyAccountScreenView;
