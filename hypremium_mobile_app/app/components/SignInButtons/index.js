import React, { PureComponent } from 'react';
import { Animated, Linking } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SafariView from 'react-native-safari-view';
import { config, hostedUIURL, redirectUriSignIn } from 'hypremium-sdk';
import SignInButtonsView from './Views';
import { MyCognitoAuth } from '../../lib/CognitoAuth';
import AppConfig from '../../config/AppConfig';

const onPressSocialSignInButton = () => {
  const env = AppConfig.environment;

  SafariView.isAvailable()
    .then(
      SafariView.show({
        url: `${hostedUIURL[env]}/login?redirect_uri=${
          redirectUriSignIn[env]
        }&response_type=code&client_id=${config[env].Auth.userPoolWebClientId}`,
        fromBottom: true,
      }),
    )
    .catch(e => console.log(e));
};

class SignInButtons extends PureComponent {
  constructor(props) {
    super(props);
    this.offsetLeft = new Animated.Value(0);
    this.offsetMiddle = new Animated.Value(0);
    this.offsetRight = new Animated.Value(0);

    this.handleSignIn = this.handleSignIn.bind(this);
    this.handleOpenURL = this.handleOpenURL.bind(this);
  }

  componentDidMount() {
    Linking.addEventListener('url', this.handleOpenURL);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.inView !== this.props.inView) {
      this.toggleButtonVisibility();
    }
  }

  componentWillUnmount() {
    Linking.removeEventListener('url', this.handleOpenURL);
  }

  async handleSignIn(url) {
    this.props.toggleFullScreenLoader();
    SafariView.dismiss();
    const myCognitoAuth = new MyCognitoAuth(
      this.props.dispatch,
      this.props.parentComponentName,
      this.props.parentComponentId,
    );
    const { count } = this.props;
    myCognitoAuth.count = count;
    await myCognitoAuth.webResponseSignIn(url);
  }

  handleOpenURL(event) {
    this.handleSignIn(event.url);
  }

  toggleButtonVisibility() {
    const { inView } = this.props;
    const duration = 300;
    const firstButtonToAnimate = inView ? this.offsetRight : this.offsetLeft;
    const lastButtonToAnimate = inView ? this.offsetLeft : this.offsetRight;

    Animated.stagger(100, [
      Animated.timing(firstButtonToAnimate, {
        toValue: this.props.isLogin ? 1 : 0,
        duration,
      }),
      Animated.timing(this.offsetMiddle, {
        toValue: this.props.isLogin ? 1 : 0,
        duration,
      }),
      Animated.timing(lastButtonToAnimate, {
        toValue: this.props.isLogin ? 1 : 0,
        duration,
      }),
    ]).start();
  }

  render() {
    return (
      <SignInButtonsView
        authenticationType={this.props.authenticationType}
        onPressTouchId={this.props.login}
        onPressSocialSignInButton={onPressSocialSignInButton}
        offsetMiddle={this.offsetMiddle}
        offsetRight={this.offsetRight}
        offsetLeft={this.offsetLeft}
      />
    );
  }
}

SignInButtons.propTypes = {
  count: PropTypes.number.isRequired,
  inView: PropTypes.bool.isRequired,
  dispatch: PropTypes.func.isRequired,
  authenticationType: PropTypes.string,
  login: PropTypes.func,
  toggleFullScreenLoader: PropTypes.func,
  parentComponentName: PropTypes.string,
  parentComponentId: PropTypes.string,
  isLogin: PropTypes.bool,
};

SignInButtons.defaultProps = {
  authenticationType: null,
  toggleFullScreenLoader: () => {},
  login: () => {},
  parentComponentName: '',
  parentComponentId: '',
  isLogin: true,
};

const mapStateToProps = state => ({
  count: state.user.data.notifications.unviewed,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SignInButtons);
