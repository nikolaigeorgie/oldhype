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
    this.topOffsetLeft = new Animated.Value(1);
    this.topOffsetMiddle = new Animated.Value(1);
    this.topOffsetRight = new Animated.Value(1);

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
    const myCognitoAuth = new MyCognitoAuth(this.props.dispatch);
    await myCognitoAuth.webResponseSignIn(url);
  }

  handleOpenURL(event) {
    this.handleSignIn(event.url);
  }

  toggleButtonVisibility() {
    const { inView } = this.props;
    const END_STATE = inView ? 0 : 1;
    const duration = 300;

    Animated.stagger(100, [
      Animated.timing(this.topOffsetLeft, {
        toValue: END_STATE,
        duration,
      }),
      Animated.timing(this.topOffsetMiddle, {
        toValue: END_STATE,
        duration,
      }),
      Animated.timing(this.topOffsetRight, {
        toValue: END_STATE,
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
        topOffsetMiddle={this.topOffsetMiddle}
        topOffsetRight={this.topOffsetRight}
        topOffsetLeft={this.topOffsetLeft}
      />
    );
  }
}

SignInButtons.propTypes = {
  inView: PropTypes.bool.isRequired,
  dispatch: PropTypes.func.isRequired,
  authenticationType: PropTypes.string,
  login: PropTypes.func,
  toggleFullScreenLoader: PropTypes.func,
};

SignInButtons.defaultProps = {
  authenticationType: null,
  toggleFullScreenLoader: () => {},
  login: () => {},
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(SignInButtons);
