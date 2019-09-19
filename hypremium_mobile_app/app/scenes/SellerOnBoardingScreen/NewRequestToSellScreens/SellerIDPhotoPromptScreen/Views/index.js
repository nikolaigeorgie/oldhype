import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Image, Text } from 'react-native';
import BorderedButton from '../../../../../components/Base/Buttons/BorderedButton';
import { Images } from '../../../../../themes';
import styles from './styles';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';

class SellerIDPhotoPromptScreenView extends PureComponent {
  renderScanPromptTitle() {
    if (this.props.positionOfID === 'front') {
      return 'Scan Front';
    }
    return 'Scan Back';
  }

  render() {
    return (
      <View style={styles.container}>
        <CustomNavBar
          isStripeLogo
          onPressLeft={this.props.popBack}
          leftImage={Images.backArrowIcon}
          rightImage={Images.poweredByStripe}
        />
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Identity Check</Text>
          <Text style={styles.headerSubtitleText}>
            {this.props.navBlurbText}
          </Text>
        </View>
        <Image
          source={Images.verifySquareLogo}
          resizeMode="contain"
          style={styles.imageStyle}
        />
        <View style={styles.contentContainer}>
          <View>
            <Text style={styles.promptText}>
              {this.renderScanPromptTitle()}
            </Text>
            <Text style={styles.promptBlurb}>
              {`Take a photo of the ${
                this.props.positionOfID
              } of your driver's license \n and ensure it is legible.`}
            </Text>
          </View>
          <View>
            <BorderedButton
              title="Take Photo"
              onPress={this.props.takePhoto}
              buttonStyle={styles.takePhotoButton}
              textStyle={styles.takePhotoText}
            />
          </View>
        </View>
      </View>
    );
  }
}

SellerIDPhotoPromptScreenView.propTypes = {
  popBack: PropTypes.func.isRequired,
  navBlurbText: PropTypes.string.isRequired,
  takePhoto: PropTypes.func.isRequired,
  positionOfID: PropTypes.string.isRequired,
};

export default SellerIDPhotoPromptScreenView;
