/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, InteractionManager } from 'react-native';
import { Navigation } from 'react-native-navigation';
import SSEntryScreenView from './views';
import styles from './views/styles';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

const SOCIAL_SECURITY_NUMBER_LENGTH = 4;

class SSEntryScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      socialSecurity: '    ',
      inputString: '',
      disabled: true,
    };
    Navigation.events().bindComponent(this);
    this.continue = this.continue.bind(this);
    this.digitPressed = this.digitPressed.bind(this);
    this.storeRef = this.storeRef.bind(this);
    this.popBack = this.popBack.bind(this);
    this.refocus = this.refocus.bind(this);
  }

  componentDidAppear() {
    InteractionManager.runAfterInteractions(() => {
      this.inputRef.focus();
    });
  }

  async popBack() {
    await Navigation.pop(this.props.componentId);
  }

  refocus() {
    this.inputRef.focus();
  }

  async continue() {
    await Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SellerApplicationConfirmation,
        passProps: {
          accessedFromProfile: this.props.accessedFromProfile,
          userInformation: this.props.userInformation,
          address: this.props.address,
          socialSecurity: this.state.socialSecurity,
          userDriverIDContent: this.props.userDriverIDContent,
        },
        options: {
          bottomTabs: {
            visible: false,
          },
        },
      },
    });
  }

  digitPressed(ssn) {
    this.setState(
      {
        inputString: ssn !== undefined ? ssn : '',
        socialSecurity: `${ssn}    `.substring(
          0,
          SOCIAL_SECURITY_NUMBER_LENGTH,
        ),
      },
      () => {
        this.setState(prevState => ({
          disabled:
            prevState.inputString.length !== SOCIAL_SECURITY_NUMBER_LENGTH,
        }));
      },
    );
  }

  storeRef(ref) {
    this.inputRef = ref;
  }

  render() {
    return (
      <View style={styles.screenWrapper}>
        <SSEntryScreenView
          disabled={this.state.disabled}
          data={this.state.socialSecurity}
          popBack={this.popBack}
          continue={this.continue}
          digitPressed={this.digitPressed}
          storeRef={this.storeRef}
          inputString={this.state.inputString}
        />
      </View>
    );
  }
}

SSEntryScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  accessedFromProfile: PropTypes.bool.isRequired,
  userInformation: PropTypes.object.isRequired,
  address: PropTypes.object.isRequired,
  userDriverIDContent: PropTypes.shape({
    positionOfID: PropTypes.string.isRequired,
    photos: PropTypes.shape({
      front: PropTypes.shape({
        base64: PropTypes.string,
        photo: PropTypes.string,
      }),
      back: PropTypes.shape({
        base64: PropTypes.string,
        photo: PropTypes.string,
      }),
    }).isRequired,
  }).isRequired,
};

export default SSEntryScreen;
