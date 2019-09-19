import React, { Component } from 'react';
import PropTypes from 'prop-types';
import valid from 'card-validator';
import { Navigation } from 'react-native-navigation';
import connect from 'react-redux/es/connect/connect';
import CreditCardTextInputView from './Views';
import Colors from '../../../../themes/Colors';
import styles from './Views/styles';
import {
  identifyCreditCard,
  returnCreditCardProviderString,
} from '../../../../lib/utils/CreditCardIdentification';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { clearCardState } from '../../../../redux/Cards/actions';

class CreditCardTextInput extends Component {
  constructor(props) {
    super(props);

    const value = '';
    const INITIAL_CARD_IMAGE = identifyCreditCard(value.slice(0, 2), false);
    const INITIAL_CARD_TEXT = returnCreditCardProviderString(value.slice(0, 2));

    this.state = {
      value,
      isValid: false,
      firstCardIsVisible: false,
      firstCard: { title: INITIAL_CARD_TEXT, image: INITIAL_CARD_IMAGE },
      secondCard: { title: INITIAL_CARD_TEXT, image: INITIAL_CARD_IMAGE },
    };

    this.onChangeText = this.onChangeText.bind(this);
    this.onPressTriggerCamera = this.onPressTriggerCamera.bind(this);
    this.isCardNumberValid = this.isCardNumberValid.bind(this);
    this.validationError = this.validationError.bind(this);

    this.refreshFirstAndSecondCardIcons = this.refreshFirstAndSecondCardIcons.bind(
      this,
    );
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.scannedCard !== this.props.scannedCard) {
      if (nextProps.scannedCard === '') return;
      const value = nextProps.scannedCard.match(/.{1,4}/g).join(' ');
      this.setState({ value });
      this.isCardNumberValid(value);
      this.refreshFirstAndSecondCardIcons(value);
      this.props.dispatch(clearCardState());
    }
  }

  onChangeText(event) {
    const { key } = event.nativeEvent;
    const { value } = this.state;

    let formattedValue = '';

    if (key === 'Backspace') {
      formattedValue = value.slice(0, -1);
    } else {
      if (value.length === 19) return;
      if (value.length === 3 || value.length === 8 || value.length === 13) {
        formattedValue = `${value}${key} `;
      } else {
        formattedValue = `${value}${key}`;
      }
    }

    this.setState({ value: formattedValue });
    this.isCardNumberValid(formattedValue);
    this.refreshFirstAndSecondCardIcons(formattedValue);
  }

  onPressTriggerCamera() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.transparent,
      },
    });
    Navigation.showOverlay({
      component: {
        name: Routes.ScanCard,
        options: {
          overlay: {
            interceptTouchOutside: true,
          },
        },
      },
    });
  }

  isCardNumberValid(number) {
    const validator = valid.number(number);
    const { isValid } = validator;

    let cardType = '';
    if (validator.card) {
      cardType = validator.card.type;
    }

    this.setState({ isValid });
    this.props.onChangeNumber(isValid, number, cardType);
  }

  refreshFirstAndSecondCardIcons(number) {
    const currentCardImage = identifyCreditCard(number.slice(0, 2), false);
    const currentCardText = returnCreditCardProviderString(number.slice(0, 2));
    const { firstCardIsVisible } = this.state;

    if (firstCardIsVisible && currentCardText !== this.state.firstCard.title) {
      this.setState(
        {
          secondCard: { title: currentCardText, image: currentCardImage },
        },
        () => {
          this.setState({ firstCardIsVisible: false });
        },
      );
    } else if (
      !firstCardIsVisible &&
      currentCardText !== this.state.secondCard.title
    ) {
      this.setState(
        {
          firstCard: { title: currentCardText, image: currentCardImage },
        },
        () => {
          this.setState({ firstCardIsVisible: true });
        },
      );
    }
  }

  validationError() {
    const VALID_CARD_LENGTH_WITH_SPACES = 19;
    if (
      !this.state.isValid &&
      this.state.value.length === VALID_CARD_LENGTH_WITH_SPACES
    ) {
      return 'Invalid Card Number';
    }

    return '';
  }

  render() {
    return (
      <CreditCardTextInputView
        registerCreditCardRef={this.props.registerCreditCardRef}
        label={this.props.label}
        tintColor={this.props.tintColor}
        autoCorrect={false}
        returnKeyType={this.props.returnKeyType}
        style={styles.inputText}
        labelTextStyle={styles.inputLabel}
        value={this.state.value}
        onChangeText={this.onChangeText}
        renderAccessory={this.props.renderAccessory}
        secureTextEntry={this.props.secureTextEntry}
        errorColor={Colors.red}
        enablesReturnKeyAutomatically
        onPressTriggerCamera={this.onPressTriggerCamera}
        errorText={this.validationError()}
        // left cards animation
        firstCardIsVisible={this.state.firstCardIsVisible}
        firstCard={this.state.firstCard}
        secondCard={this.state.secondCard}
      />
    );
  }
}

CreditCardTextInput.propTypes = {
  returnKeyType: PropTypes.string,
  label: PropTypes.string,
  tintColor: PropTypes.string,
  renderAccessory: PropTypes.func,
  secureTextEntry: PropTypes.bool,
  scannedCard: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  // callback
  onChangeNumber: PropTypes.func.isRequired,
  registerCreditCardRef: PropTypes.func.isRequired,
};

CreditCardTextInput.defaultProps = {
  returnKeyType: 'next',
  label: 'Card Number',
  tintColor: Colors.HDarkGray,
  renderAccessory: null,
  secureTextEntry: false,
};

const mapStateToProps = state => ({
  scannedCard: state.cards.scannedCard,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CreditCardTextInput);
