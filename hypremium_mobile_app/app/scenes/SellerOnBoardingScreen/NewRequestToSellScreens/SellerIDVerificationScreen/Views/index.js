import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Image, TouchableOpacity, Text } from 'react-native';
import BorderedButton from '../../../../../components/Base/Buttons/BorderedButton';
import DarkTextButton from '../../../../../components/Base/Buttons/DarkTextButton';
import { Images } from '../../../../../themes';
import GreenCheckAnimation from '../../../../../components/Lottie/GreenCheckAnimation';
import styles from './styles';
import CustomNavBar from '../../../../../components/Base/NavBars/CustomNavBar';

class SellerIDVerificationScreenView extends PureComponent {
  renderID() {
    if (this.props.positionOfID === 'front') {
      return 'Front ID';
    }
    return 'Back ID';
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
          <Text style={styles.headerText}>Verify Photo</Text>
          <Text style={styles.headerSubtitleText}>
            Please ensure all edges of the document are visible.
          </Text>
        </View>
        <Image
          source={{ uri: this.props.photo }}
          resizeMode="contain"
          style={styles.imageStyle}
        />
        <View style={styles.contentContainer}>
          <TouchableOpacity onPress={this.props.popBack}>
            <Text style={styles.promptText}>Retake Photo</Text>
          </TouchableOpacity>
          <BorderedButton
            title={this.renderID()}
            buttonStyle={styles.takePhotoButton}
            textStyle={styles.takePhotoText}
            rightView={<GreenCheckAnimation style={styles.checkMarkImage} />}
          />
          <View style={styles.continueButtonContainer}>
            <DarkTextButton
              onPress={this.props.takePhoto}
              buttonText="Continue"
              disabled={this.props.continueDisabled}
            />
          </View>
        </View>
      </View>
    );
  }
}

SellerIDVerificationScreenView.propTypes = {
  takePhoto: PropTypes.func.isRequired,
  positionOfID: PropTypes.string.isRequired,
  photo: PropTypes.string.isRequired,
  popBack: PropTypes.func.isRequired,
  continueDisabled: PropTypes.bool.isRequired,
};

export default SellerIDVerificationScreenView;
