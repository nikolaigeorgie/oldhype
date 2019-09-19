import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, Image } from 'react-native';
import { Images, Colors } from '../../../../../themes';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';
import reusedStyle from '../../VerifyAccountScreen/views/styles';
import styles from './styles';
import BorderedButton from '../../../../../components/Base/Buttons/BorderedButton';
import DarkTextButton from '../../../../../components/Base/Buttons/DarkTextButton';

class SSInfoScreenView extends Component {
  render() {
    return (
      <View style={reusedStyle.container}>
        <CustomNavBar
          isStripeLogo
          onPressLeft={this.props.popBack}
          leftImage={Images.backArrowIcon}
          rightImage={Images.poweredByStripe}
        />
        <View style={reusedStyle.contentWrapper}>
          <View style={reusedStyle.headerWrapper}>
            <Text style={reusedStyle.headerText}>Social Security</Text>
            <Text
              numberOfLines={3}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              style={reusedStyle.blurbText}
            >
              The last suggested step is to provide the last four of your
              social. This can be skipped, but can delay payouts if a certain
              volume of sales is reached.
            </Text>
          </View>
          <View style={styles.socialSecurityPhone}>
            <Image
              source={Images.socialSecurityPhone}
              resizeMode="contain"
              style={styles.socialSecurityPhoneImage}
            />
          </View>
          <View style={styles.bottomContent}>
            <View style={styles.bottomContentLayout}>
              <View style={styles.bottomContentTextWrapper}>
                <Text style={reusedStyle.bottomModalHeader}>
                  Identify Verification
                </Text>
                <Text
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.5}
                  style={reusedStyle.blurbText}
                >
                  We suggest entering it to prevent delays, but this step can be
                  skipped.
                </Text>
              </View>
              <View style={styles.buttonContainer}>
                <DarkTextButton
                  buttonText="Continue"
                  onPress={this.props.continue}
                />
                <BorderedButton
                  title="Skip"
                  onPress={this.props.skip}
                  buttonStyle={[
                    reusedStyle.skipButtonStyle,
                    styles.skipButtonStyle,
                  ]}
                  textStyle={reusedStyle.buttonText}
                  selectedColor={Colors.HMediumGray}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  }
}

SSInfoScreenView.propTypes = {
  skip: PropTypes.func,
  continue: PropTypes.func,
  popBack: PropTypes.func,
};

SSInfoScreenView.defaultProps = {
  skip: () => {},
  continue: () => {},
  popBack: () => {},
};

export default SSInfoScreenView;
