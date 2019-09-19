import React, { PureComponent } from 'react';
import { View, Image, TouchableOpacity, Animated } from 'react-native';
import { TextField } from 'react-native-material-textfield';
import FlipCard from 'react-native-flip-card';
import PropTypes from 'prop-types';
import { Colors, Images } from '../../../../../themes';
import styles from './styles';

const PADDING_FOR_LABEL = 32;

class CreditCardTextInputView extends PureComponent {
  constructor(props) {
    super(props);
    this.animatedLabelOffset = new Animated.Value(1);
    this.renderAccessory = this.renderAccessory.bind(this);
    this.toggleLabelOffset = this.toggleLabelOffset.bind(this);
  }

  toggleLabelOffset() {
    if (this.props.value.length > 0) return;
    const DURATION = 200;
    // eslint-disable-next-line
    const currentValue = this.animatedLabelOffset._value;
    const nextValue = currentValue === 0 ? 1 : 0;

    Animated.timing(this.animatedLabelOffset, {
      toValue: nextValue,
      duration: DURATION,
    }).start();
  }

  renderAccessory() {
    return (
      <TouchableOpacity
        hitslop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        onPress={this.props.onPressTriggerCamera}
      >
        <Image
          source={Images.cameraIcon}
          style={styles.accessoryStyle}
          resizeMode="contain"
        />
      </TouchableOpacity>
    );
  }

  render() {
    return (
      <View style={styles.containerView}>
        <View style={styles.flipCardContainer}>
          <FlipCard
            style={styles.flipCard}
            useNativeDriver
            flipHorizontal
            flip={this.props.firstCardIsVisible}
          >
            <View>
              <Image
                source={this.props.secondCard.image}
                style={styles.accessoryViewLeft}
                resizeMode="contain"
              />
            </View>
            <View>
              <Image
                source={this.props.firstCard.image}
                style={styles.accessoryViewLeft}
                resizeMode="contain"
              />
            </View>
          </FlipCard>
        </View>
        <TextField
          ref={this.props.registerCreditCardRef}
          label={this.props.label}
          tintColor={this.props.tintColor}
          autoCorrect={false}
          inputAccessoryViewID="creditCardInputButtonID"
          returnKeyType={this.props.returnKeyType}
          style={styles.inputText}
          labelTextStyle={[
            styles.inputLabel,
            {
              paddingLeft: this.animatedLabelOffset.interpolate({
                inputRange: [0, 1],
                outputRange: [0, PADDING_FOR_LABEL * 1.1],
              }),
            },
          ]}
          inputContainerStyle={styles.inputContainerStyle}
          value={this.props.value}
          onKeyPress={this.props.onChangeText}
          error={this.props.errorText}
          renderAccessory={this.renderAccessory}
          secureTextEntry={this.props.secureTextEntry}
          errorColor={Colors.red}
          enablesReturnKeyAutomatically
          textContentType="none"
          maxLength={19}
          keyboardType="numeric"
          onFocus={this.toggleLabelOffset}
          onBlur={this.toggleLabelOffset}
        />
      </View>
    );
  }
}

CreditCardTextInputView.propTypes = {
  onChangeText: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  returnKeyType: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  tintColor: PropTypes.string.isRequired,
  errorText: PropTypes.string.isRequired,
  secureTextEntry: PropTypes.bool.isRequired,
  onPressTriggerCamera: PropTypes.func.isRequired,
  // Left cards
  firstCardIsVisible: PropTypes.bool.isRequired,
  firstCard: PropTypes.shape({
    title: PropTypes.string.isRequired,
    image: PropTypes.number.isRequired,
  }).isRequired,
  secondCard: PropTypes.shape({
    title: PropTypes.string.isRequired,
    image: PropTypes.number.isRequired,
  }).isRequired,
  registerCreditCardRef: PropTypes.func.isRequired,
};

export default CreditCardTextInputView;
