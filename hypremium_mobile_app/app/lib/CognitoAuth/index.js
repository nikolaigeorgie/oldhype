import { CognitoAuth } from 'amazon-cognito-auth-js';
import { StorageHelper } from '@aws-amplify/core';
import moment from 'moment';
import { Auth } from 'aws-amplify';
import Intercom from 'react-native-intercom';
import {
  config,
  hostedUIURL,
  redirectUriSignOut,
  redirectUriSignIn,
} from 'hypremium-sdk';
import { Navigation } from 'react-native-navigation';
import AppConfig from '../../config/AppConfig';
import { updateCognitoAttributes } from '../AmplifyUtils';
import { loadDataForSignedInUser } from '../../redux/Core/actions';
import { startTabBar } from '../../navigation/NavigationRouter/RouteActions/TabBar';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import {
  registerIntercomUser,
  updateIntercomUser,
} from '../utils/supportUtils';

const storage = new StorageHelper().getStorage();

export class MyCognitoAuth {
  constructor(dispatch, componentName, componentId) {
    this.dispatch = dispatch;
    const env = AppConfig.environment;

    const cognitoAuthParams = {
      ClientId: config[env].Auth.userPoolWebClientId,
      AppWebDomain: hostedUIURL[env].replace('https://', ''),
      TokenScopesArray: [
        'phone',
        'email',
        'profile',
        'openid',
        'aws.cognito.signin.user.admin',
      ],
      RedirectUriSignIn: redirectUriSignIn[env],
      RedirectUriSignOut: redirectUriSignOut[env],
      AdvancedSecurityDataCollectionFlag: true,
      Storage: storage,
    };
    this.count = 0;
    this.callback = undefined;
    this.componentName = componentName || '';
    this.componentId = componentId || '';

    this.cognitoAuthClient = new CognitoAuth(cognitoAuthParams);
    this.cognitoAuthClient.useCodeGrantFlow();
    this.cognitoAuthClient.userhandler = {
      onSuccess: () => {
        if (this.callback !== undefined) {
          this.callback();
        } else {
          this.handleCognitoAuthSuccess();
        }
      },
      onFailure: err => {
        console.log(err, 'cognitoAuthError');
      },
    };

    this.refreshUserTokens = this.refreshUserTokens.bind(this);
  }

  async handleCognitoAuthSuccess() {
    const user = await Auth.currentAuthenticatedUser();
    // Either navigates user after successful sign in, or refreshes tokens.
    // Unfortunately, this is the only callback provided in the cognito-auth SDK
    // so we are required to share it for both flows.

    if (
      this.componentName === 'LoginScreen' ||
      this.componentName === 'SignUpScreen'
    ) {
      if (
        user.attributes['custom:onboarding_status'] &&
        user.attributes['custom:onboarding_status'] === 'ONBOARDING_COMPLETED'
      ) {
        await this.dispatch(loadDataForSignedInUser(user));

        Intercom.registerIdentifiedUser({ userId: user.username });

        startTabBar(this.count);
      } else {
        const attributes = {
          'custom:onboarding_status': 'USERNAME_SETUP',
        };
        await updateCognitoAttributes(attributes, this.dispatch);
        await this.dispatch(loadDataForSignedInUser(user));

        Navigation.setStackRoot(this.componentId, {
          component: {
            name: Routes.OnBoardingUsername,
            options: {
              animations: {
                setStackRoot: {
                  enable: false,
                },
              },
            },
          },
        });
      }
    } else if (
      this.lastRefreshTime !== undefined &&
      moment().diff(this.lastRefreshTime) > 5000
    ) {
      await this.refreshUserTokens();
    }
  }

  async webResponseSignIn(callbackURL) {
    try {
      await Auth.currentAuthenticatedUser();
      await this.handleCognitoAuthSuccess();
    } catch (err) {
      try {
        await this.cognitoAuthClient.parseCognitoWebResponse(callbackURL);
      } catch (e) {
        // TODO reportError handling, with switch case to only show our own error messages
        console.log(e, 'cognitoAuthClient error occurred');
      }
    }
  }

  async refreshUserTokens() {
    this.lastRefreshTime = moment();
    const refreshToken = this.cognitoAuthClient.signInUserSession
      .getRefreshToken()
      .getToken();

    try {
      await this.cognitoAuthClient.refreshSession(refreshToken);
    } catch (e) {
      console.log(e, 'refresh token error');
    }
  }
}
