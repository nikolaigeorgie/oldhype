import React, { Component } from 'react';
import { View, Text } from 'react-native';
import PropTypes from 'prop-types';
import WideButtonWithImage from '../../../../components/Base/Buttons/WideButtonWithImage';
import { Images, Colors } from '../../../../themes';
import styles from './styles';
import Scaled from '../../../../themes/Scaled';

class RequirementConfirmationButtons extends Component {
  constructor(props) {
    super(props);

    this.state = {
      itemQualitySelected: false,
      shippingSelected: false,
    };

    this.shippingButtonPressed = this.shippingButtonPressed.bind(this);
    this.itemQualityButtonPressed = this.itemQualityButtonPressed.bind(this);
  }

  shippingButtonPressed() {
    this.setState({ shippingSelected: !this.state.shippingSelected }, () => {
      this.props.onButtonStatusChange(
        this.state.shippingSelected && this.state.itemQualitySelected,
      );
    });
  }
  itemQualityButtonPressed() {
    this.setState(
      { itemQualitySelected: !this.state.itemQualitySelected },
      () => {
        this.props.onButtonStatusChange(
          this.state.shippingSelected && this.state.itemQualitySelected,
        );
      },
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <View style={styles.blurbContainer}>
          <Text style={styles.buttonBlurb}>
            Confirm your listing details below
          </Text>
        </View>
        <WideButtonWithImage
          text="My item is brand new and unworn"
          rightImage={
            this.state.itemQualitySelected
              ? Images.greenCircleEnabled
              : Images.greenCircleDisabled
          }
          onPress={this.itemQualityButtonPressed}
          fontSize={Scaled.fontSize.h11}
          textColor={
            this.state.itemQualitySelected ? Colors.black : Colors.HMediumGray
          }
          imageTintColor={null}
          height={Scaled.screen.width / 9}
          borderRadius={Scaled.screen.width / 50}
        />
        <View style={styles.emptySpaceView} />
        <WideButtonWithImage
          text="Will ship within two business days"
          rightImage={
            this.state.shippingSelected
              ? Images.greenCircleEnabled
              : Images.greenCircleDisabled
          }
          onPress={this.shippingButtonPressed}
          fontSize={Scaled.fontSize.h11}
          textColor={
            this.state.shippingSelected ? Colors.black : Colors.HMediumGray
          }
          imageTintColor={null}
          height={Scaled.screen.width / 9}
          borderRadius={Scaled.screen.width / 50}
        />
      </View>
    );
  }
}

RequirementConfirmationButtons.propTypes = {
  onButtonStatusChange: PropTypes.func.isRequired,
};

export default RequirementConfirmationButtons;
