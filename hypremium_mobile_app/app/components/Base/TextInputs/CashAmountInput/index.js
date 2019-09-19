import React, { Component } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import PropTypes from 'prop-types';
import { Scaled } from '../../../../themes';
import styles from './styles';

const ITEM_OFFSET = 150;
const TENSION = 300;
const FRICTION = 100;

const loadDraftValue = value => {
  const digitsArray = [0, 0, 0, 0, 0];
  if (!value) return digitsArray;

  const digits = `${value}`.split('');
  digits.forEach((digit, index) => {
    digitsArray[4 - index] = +digit;
  });
  return digitsArray;
};

const dollarHeight = Scaled.screen.height > 600 ? 35 : 22;

class CashAmountInput extends Component {
  constructor(props) {
    super(props);
    const digits = loadDraftValue(props.preloadedDraftPrice);
    const value = props.preloadedDraftPrice;

    const dollar0IsVisible = value / 10000 >= 1;
    const dollar1IsVisible = value / 1000 >= 1;
    const dollar2IsVisible = value / 100 >= 1;
    const dollar3IsVisible = value / 10 >= 1;
    const dollar4IsVisible = value >= 1;

    this.dollar0 = digits[0];
    this.dollar1 = digits[1];
    this.dollar2 = digits[2];
    this.dollar3 = digits[3];
    this.dollar4 = digits[4];
    this.cent0 = 0;
    this.cent1 = 0;
    this.dollar0IsVisible = dollar0IsVisible;
    this.dollar1IsVisible = dollar1IsVisible;
    this.dollar2IsVisible = dollar2IsVisible;
    this.dollar3IsVisible = dollar3IsVisible;
    this.dollar4IsVisible = dollar4IsVisible;
    this.cent0IsVisible = false;
    this.cent1IsVisible = false;
    this.placeholderIsVisible = !value || value === '0';
    this.periodIsVisible = false;

    this.dollar0AnimatedOffset = new Animated.Value(
      dollar0IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar1AnimatedOffset = new Animated.Value(
      dollar1IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar2AnimatedOffset = new Animated.Value(
      dollar2IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar3AnimatedOffset = new Animated.Value(
      dollar3IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar4AnimatedOffset = new Animated.Value(
      dollar4IsVisible ? 0 : ITEM_OFFSET,
    );
    this.cent0AnimatedOffset = new Animated.Value(ITEM_OFFSET);
    this.cent1AnimatedOffset = new Animated.Value(ITEM_OFFSET);
    this.periodAnimatedOffset = new Animated.Value(ITEM_OFFSET);

    this.render = this.render.bind(this);
    this.onChangeText = this.onChangeText.bind(this);
    this.animateItemIn = this.animateItemIn.bind(this);
    this.focus = this.focus.bind(this);
    this.registerCashInputRef = this.registerCashInputRef.bind(this);
  }

  async onChangeText(event) {
    const digit = event.nativeEvent.key;

    if (digit === '.') {
      if (this.props.noDecimal || this.periodIsVisible) return;

      if (!this.dollar4IsVisible) {
        this.animateItemIn('dollar4AnimatedOffset');
      }

      this.periodIsVisible = true;
      this.placeholderIsVisible = false;
      this.dollar4IsVisible = true;

      setTimeout(() => this.animateItemIn('periodAnimatedOffset'), 50);
      return;
    }

    if (digit === 'Backspace') {
      await this.deleteDigit();
    } else if (this.periodIsVisible) {
      await this.centManipulation(+digit);
    } else {
      await this.dollarManipulation(+digit);
    }

    this.props.onChange(
      +`${this.dollar4IsVisible ? this.dollar4 : ''}${
        this.dollar3IsVisible ? this.dollar3 : ''
      }${this.dollar2IsVisible ? this.dollar2 : ''}${
        this.dollar1IsVisible ? this.dollar1 : ''
      }${this.dollar0IsVisible ? this.dollar0 : ''}${
        this.periodIsVisible ? '.' : ''
      }${this.cent1IsVisible ? this.cent1 : ''}${
        this.cent0IsVisible ? this.cent0 : ''
      }`,
    );
  }

  reviveInput() {
    const digits = loadDraftValue(this.props.preloadedDraftPrice);
    const value = this.props.preloadedDraftPrice;

    const dollar0IsVisible = value / 10000 >= 1;
    const dollar1IsVisible = value / 1000 >= 1;
    const dollar2IsVisible = value / 100 >= 1;
    const dollar3IsVisible = value / 10 >= 1;
    const dollar4IsVisible = value >= 1;

    this.dollar0 = digits[0];
    this.dollar1 = digits[1];
    this.dollar2 = digits[2];
    this.dollar3 = digits[3];
    this.dollar4 = digits[4];
    this.dollar0IsVisible = dollar0IsVisible;
    this.dollar1IsVisible = dollar1IsVisible;
    this.dollar2IsVisible = dollar2IsVisible;
    this.dollar3IsVisible = dollar3IsVisible;
    this.dollar4IsVisible = dollar4IsVisible;
    this.placeholderIsVisible = !value;

    this.dollar0AnimatedOffset = new Animated.Value(
      dollar0IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar1AnimatedOffset = new Animated.Value(
      dollar1IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar2AnimatedOffset = new Animated.Value(
      dollar2IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar3AnimatedOffset = new Animated.Value(
      dollar3IsVisible ? 0 : ITEM_OFFSET,
    );
    this.dollar4AnimatedOffset = new Animated.Value(
      dollar4IsVisible ? 0 : ITEM_OFFSET,
    );
    this.cent0AnimatedOffset = new Animated.Value(ITEM_OFFSET);
    this.cent1AnimatedOffset = new Animated.Value(ITEM_OFFSET);
    this.periodAnimatedOffset = new Animated.Value(ITEM_OFFSET);
    this.focus = this.focus.bind(this);
  }

  animateItemIn(item) {
    Animated.spring(this[item], {
      fromValue: this[item],
      toValue: 0,
      tension: TENSION,
      friction: FRICTION,
      useNativeDriver: true,
    }).start(this[item].setValue(ITEM_OFFSET));
  }

  async dollarManipulation(digit) {
    if (!this.dollar4IsVisible) {
      if (this.props.noDecimal && digit === 0) return;

      this.dollar4IsVisible = true;
      this.dollar4 = digit;
      this.placeholderIsVisible = false;

      if (digit === 0) {
        setTimeout(() => this.animateItemIn('periodAnimatedOffset'), 50);
        this.periodIsVisible = true;
      }
      this.animateItemIn('dollar4AnimatedOffset');
    } else if (!this.dollar3IsVisible) {
      this.dollar3IsVisible = true;
      this.dollar3 = digit;
      this.animateItemIn('dollar3AnimatedOffset');
    } else if (!this.dollar2IsVisible) {
      this.dollar2IsVisible = true;
      this.dollar2 = digit;
      this.animateItemIn('dollar2AnimatedOffset');
    } else if (!this.dollar1IsVisible) {
      this.dollar1IsVisible = true;
      this.dollar1 = digit;
      this.animateItemIn('dollar1AnimatedOffset');
    } else if (!this.dollar0IsVisible) {
      this.dollar0IsVisible = true;
      this.dollar0 = digit;
      this.animateItemIn('dollar0AnimatedOffset');
    }
  }

  async centManipulation(digit) {
    if (!this.cent1IsVisible) {
      this.cent1 = digit;
      this.cent1IsVisible = true;
      this.animateItemIn('cent1AnimatedOffset');
    } else if (!this.cent0IsVisible) {
      this.cent0IsVisible = true;
      this.cent0 = digit;
      this.animateItemIn('cent0AnimatedOffset');
    }
  }

  async deleteDigit() {
    if (this.cent0IsVisible) {
      this.cent0IsVisible = false;
      this.cent0 = 0;
    } else if (this.cent1IsVisible) {
      this.cent1IsVisible = false;
      this.cent1 = 0;
    } else if (this.periodIsVisible) {
      this.periodIsVisible = false;
      if (this.dollar4 === 0) {
        this.dollar4IsVisible = false;
        this.placeholderIsVisible = true;
      }
    } else if (this.dollar0IsVisible) {
      this.dollar0IsVisible = false;
      this.dollar0 = 0;
    } else if (this.dollar1IsVisible) {
      this.dollar1IsVisible = false;
      this.dollar1 = 0;
    } else if (this.dollar2IsVisible) {
      this.dollar2IsVisible = false;
      this.dollar2 = 0;
    } else if (this.dollar3IsVisible) {
      this.dollar3IsVisible = false;
      this.dollar3 = 0;
    } else if (this.dollar4IsVisible) {
      this.dollar4IsVisible = false;
      this.dollar4 = 0;
      this.placeholderIsVisible = true;
    }
  }

  focus() {
    this.cashOutInput.focus();
  }

  registerCashInputRef(ref) {
    this.cashOutInput = ref;
  }

  renderTintColor() {
    return this.props.isInvalid ? '#ff0000' : 'black';
  }

  render() {
    const { flex, bottom, fontSize, height, dollarFontSize } = this.props;
    const dollarSize = dollarFontSize || dollarHeight;
    const numberTintColor = this.renderTintColor();

    return (
      <TouchableWithoutFeedback onPress={this.focus}>
        <View style={[styles.buttonContainer, { flex, bottom, height }]}>
          <Text
            style={[
              styles.currency,
              { color: numberTintColor, fontSize: dollarSize },
              this.placeholderIsVisible && !this.periodIsVisible
                ? styles.placeholder
                : null,
            ]}
            adjustsFontSizeToFit
            minimumFontScale={0.65}
            numberOfLines={1}
          >
            $
          </Text>
          {this.placeholderIsVisible && (
            <Text
              style={[
                styles.digit,
                styles.placeholder,
                {
                  fontSize,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              0
            </Text>
          )}
          {this.dollar4IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.dollar4AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.dollar4}
            </Animated.Text>
          )}
          {this.dollar3IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  color: numberTintColor,
                  transform: [{ translateY: this.dollar3AnimatedOffset }],
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.dollar3}
            </Animated.Text>
          )}
          {this.dollar2IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.dollar2AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.dollar2}
            </Animated.Text>
          )}
          {this.dollar1IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.dollar1AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.dollar1}
            </Animated.Text>
          )}
          {this.dollar0IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.dollar0AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.dollar0}
            </Animated.Text>
          )}
          {this.periodIsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.periodAnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              .
            </Animated.Text>
          )}
          {this.cent1IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.cent1AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.cent1}
            </Animated.Text>
          )}
          {this.cent0IsVisible && (
            <Animated.Text
              style={[
                styles.digit,
                {
                  fontSize,
                  transform: [{ translateY: this.cent0AnimatedOffset }],
                  color: numberTintColor,
                },
              ]}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              numberOfLines={1}
            >
              {this.cent0}
            </Animated.Text>
          )}
          <TextInput
            value=""
            maxLength={0}
            caretHidden
            contextMenuHidden
            style={styles.textInput}
            onKeyPress={this.onChangeText}
            keyboardAppearance="dark"
            keyboardType="numeric"
            textContentType="none"
            ref={this.registerCashInputRef}
            editable={this.props.editable}
            selectionColor="#fff" // TEMP solution for broken ref
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

CashAmountInput.propTypes = {
  onChange: PropTypes.func.isRequired,
  preloadedDraftPrice: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  noDecimal: PropTypes.bool,
  bottom: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  flex: PropTypes.number,
  editable: PropTypes.bool,
  isInvalid: PropTypes.bool,
  fontSize: PropTypes.number,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  dollarFontSize: PropTypes.number,
};

CashAmountInput.defaultProps = {
  preloadedDraftPrice: 0,
  noDecimal: false,
  bottom: 0,
  flex: 1,
  editable: true,
  isInvalid: false,
  fontSize: Scaled.fontSize.h1,
  height: 'auto',
  dollarFontSize: undefined,
};
export default CashAmountInput;
