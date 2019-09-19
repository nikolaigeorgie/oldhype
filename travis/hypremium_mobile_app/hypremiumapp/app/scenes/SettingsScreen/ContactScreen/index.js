import React from 'react';
import PropTypes from 'prop-types';
import { View, Alert, Keyboard, Animated } from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Images } from '../../../themes/index';
import SupportForm from './SupportForm/index';
import SubmitButton from '../../../components/Base/Buttons/SubmitButton/index';
import ConfirmationView from './ConfirmationView/index';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics/index';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar/index';
import SettingsListHeader from '../../../components/Base/ListItems/SettingsListHeader/index';
import Scaled from '../../../themes/Scaled';
import WhiteButton from '../../../components/Base/Buttons/WhiteButton';

const { height } = Scaled.screen;
const DEFAULT_KEYBOARD_VALUE = 30;
const INQUIRY_FADE_DELAY = 2500;
const THANK_YOU_FADE_DELAY = 2000;
const CHECK_FADE_DELAY = 1000;
const X_OFFSET = 11;

const calculateShowScrollHeight = keyboardHeight => {
  if (height < 600) {
    return keyboardHeight > 230 ? 200 : 145;
  }
  return 140;
};

class ContactScreen extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      orderNumber: props.orderNumber || '',
      body: '',
      subject: props.orderNumber ? 'Order Issue' : '',

      // Fade out and fade in animation handlers
      formIsRendered: true,
      confirmationIsRendered: false,
      fadeOutForm: new Animated.Value(1),
      fadeInCheck: new Animated.Value(0),
      fadeInThankYou: new Animated.Value(0),
      fadeInInquiry: new Animated.Value(0),

      // Keyboard animation handlers
      submitBottomSpacing: new Animated.Value(Scaled.screen.width * 0.4),
      scrollViewHeight: new Animated.Value(0),
    };

    this.render = this.render.bind(this);
    this.submitPressed = this.submitPressed.bind(this);
    this.formComplete = this.formComplete.bind(this);
    this.updateOrderNumber = this.updateOrderNumber.bind(this);
    this.keyboardWillHide = this.keyboardWillHide.bind(this);
    this.keyboardWillShow = this.keyboardWillShow.bind(this);
    this.animate = this.animate.bind(this);
    this.renderForm = this.renderForm.bind(this);
    this.renderConfirmation = this.renderConfirmation.bind(this);
    this.scrollToTop = this.scrollToTop.bind(this);
    this.onChangeBody = this.onChangeBody.bind(this);
    this.onChangeSubject = this.onChangeSubject.bind(this);
  }

  componentWillMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow,
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide,
    );
  }

  componentDidMount() {
    trackScreenView('ContactScreen');
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  onChangeBody(body) {
    this.setState({ body });
  }

  onChangeSubject(subject) {
    this.setState({ subject });
  }

  /*
    On keyboard show and hide, we are doing a few things:
      1) Animating the submit button up
      2) Adding buffer space under the form to make up
      for the keyboard.
      3) Scrolling the scroll view in some direction to
      make sure the desired form piece is being shown
  */
  keyboardWillShow(event) {
    const keyboardHeight = event.endCoordinates.height;
    this.scrollToBottom(event.endCoordinates.height);
    Animated.spring(this.state.submitBottomSpacing, {
      duration: 50,
      toValue: keyboardHeight + 10,
      bounciness: 2,
    }).start();
  }

  async scrollToBottom(keyboardHeight) {
    const newScrollViewHeight = ifIphoneX(
      160,
      calculateShowScrollHeight(keyboardHeight),
    );
    const scrollToValue = newScrollViewHeight - ifIphoneX(X_OFFSET, 0);
    await this.scrollForm._component.scrollTo({
      y: scrollToValue,
      animated: true,
    });
    Animated.spring(this.state.scrollViewHeight, {
      duration: 60,
      toValue: newScrollViewHeight,
    }).start();
  }

  keyboardWillHide() {
    this.scrollToTop();
    Animated.spring(this.state.submitBottomSpacing, {
      duration: 50,
      toValue: DEFAULT_KEYBOARD_VALUE,
      bounciness: 2,
    }).start();
  }

  async scrollToTop() {
    const scrollToValue = ifIphoneX(0, 50);
    await this.scrollForm._component.scrollTo({
      y: scrollToValue,
      animated: true,
    });
    Animated.spring(this.state.scrollViewHeight, {
      duration: 50,
      toValue: 0,
    }).start();
  }

  formComplete() {
    const orderConflict =
      this.state.subject === 'Order Issue' && this.state.orderNumber.length < 6;
    if (
      !(this.state.subject === 'Choose One' || !this.state.subject) &&
      this.state.body.length > 0 &&
      !orderConflict
    ) {
      return true;
    }

    const errorMessage = orderConflict
      ? 'Please provide a valid order number associated with this request.'
      : 'The subject and body of this support request are required.';
    Alert.alert('Support Request', errorMessage, [{ text: 'OK' }], {
      cancelable: false,
    });

    return false;
  }

  animate() {
    Animated.sequence([
      Animated.timing(this.state.fadeOutForm, {
        duration: 500,
        toValue: 0,
      }).start(() => {
        this.setState({
          formIsRendered: false,
          confirmationIsRendered: true,
        });
      }),
      Animated.timing(this.state.fadeInCheck, {
        toValue: 1,
        delay: CHECK_FADE_DELAY,
      }).start(),
      Animated.timing(this.state.fadeInThankYou, {
        toValue: 1,
        delay: THANK_YOU_FADE_DELAY,
      }).start(),
      Animated.timing(this.state.fadeInInquiry, {
        toValue: 1,
        delay: INQUIRY_FADE_DELAY,
      }).start(),
    ]);
  }

  submitPressed() {
    Keyboard.dismiss();
    if (!this.formComplete()) {
      return;
    }
    this.animate();

    // TODO upload some request ticket somewhere?
  }

  updateOrderNumber(orderNumber) {
    if (
      orderNumber.length === 0 ||
      orderNumber.charAt(orderNumber.length - 1).match(/^[A-Za-z0-9]$/)
    ) {
      this.setState({ orderNumber });
    }
  }

  renderForm() {
    return this.state.formIsRendered ? (
      <Animated.View style={{ flex: 1, opacity: this.state.fadeOutForm }}>
        <SupportForm
          subject={this.state.subject}
          onSubjectChange={this.onChangeSubject}
          orderNumber={this.state.orderNumber}
          orderNumberOptional={!this.props.orderNumber}
          onOrderNumberChange={this.updateOrderNumber}
          body={this.state.body}
          onBodyChange={this.onChangeBody}
        />
      </Animated.View>
    ) : (
      <View />
    );
  }

  renderSubmit() {
    return this.state.formIsRendered ? (
      <Animated.View
        style={[
          styles.bottomButtonContainer,
          { bottom: this.state.submitBottomSpacing },
        ]}
      >
        <WhiteButton
          text="SUBMIT"
          paddingHorizontal={0}
          widthPercentage="40%"
          onPress={this.submitPressed}
        />
      </Animated.View>
    ) : (
      <View />
    );
  }

  renderConfirmation() {
    return this.state.confirmationIsRendered ? (
      <ConfirmationView
        checkOpacity={this.state.fadeInCheck}
        thankYouOpacity={this.state.fadeInThankYou}
        inquiryOpacity={this.state.fadeInInquiry}
      />
    ) : (
      <View />
    );
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Contact Us"
          customOnPress={Keyboard.dismiss}
        />
        <Animated.ScrollView
          ref={ref => {
            this.scrollForm = ref;
          }}
        >
          <Animated.View style={{ opacity: this.state.fadeOutForm }}>
            <SettingsListHeader
              marginTop={Scaled.settingsNavBarHeight.height}
              item={{
                title: "We're here to help.",
                image: Images.infoOutlineIcon,
              }}
            />
          </Animated.View>
          <View style={styles.formContainer}>
            {this.renderForm()}
            {this.renderConfirmation()}
          </View>
          <Animated.View style={{ height: this.state.scrollViewHeight }} />
        </Animated.ScrollView>
        {this.renderSubmit()}
      </View>
    );
  }
}

ContactScreen.propTypes = {
  orderNumber: PropTypes.string,
};

ContactScreen.defaultProps = {
  orderNumber: '',
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const mapStateToProps = state => ({
  user: state.user.data,
  email: state.user.data.email,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ContactScreen);
