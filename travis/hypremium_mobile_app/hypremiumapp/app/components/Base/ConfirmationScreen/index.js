import React, { PureComponent } from 'react';
import { SafeAreaView, Text, View, Image } from 'react-native';
import PropTypes from 'prop-types';
import WhiteButton from '../Buttons/WhiteButton';
import Images from '../../../themes/Images';
import styles from './styles';
import GreenCheckAnimation from '../../Lottie/GreenCheckAnimation';

class ConfirmationScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.generateImage = this.generateImage.bind(this);
  }

  generateImage() {
    if (this.props.success) {
      return <GreenCheckAnimation />;
    }

    return <Image source={Images.failedIcon} style={styles.image} />;
  }

  render() {
    return (
      <SafeAreaView style={styles.containerView}>
        <View style={styles.imageContainer}>{this.generateImage()}</View>
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>{this.props.headerText}</Text>
          <Text style={styles.textBlurb}>{this.props.textBlurb}</Text>
        </View>
        <View style={styles.bottomButtonContainer}>
          <WhiteButton
            text={this.props.buttonText}
            onPress={this.props.onPress}
            isLoading={this.props.loading}
            disabled={this.props.loading}
          />
        </View>
      </SafeAreaView>
    );
  }
}

ConfirmationScreen.propTypes = {
  success: PropTypes.bool.isRequired,
  headerText: PropTypes.string.isRequired,
  textBlurb: PropTypes.string.isRequired,
  buttonText: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default ConfirmationScreen;
