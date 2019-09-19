/* eslint-disable react/forbid-prop-types */
import React, { Component } from 'react';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import SSNUpdateScreenView from './Views';
import Routes from '../../../../../navigation/NavigationRouter/RouteActions/Routes';

const SOCIAL_SECURITY_NUMBER_LENGTH = 4;

class SSNUpdateScreen extends Component {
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
    this.inputRef.focus();
  }

  async popBack() {
    await Navigation.pop(this.props.componentId);
  }

  refocus() {
    if (!this.inputRef === undefined) this.inputRef.focus();
  }

  async continue() {
    const { socialSecurity } = this.state;
    await Navigation.push(this.props.componentId, {
      component: {
        name: Routes.SuccessScreen,
        passProps: {
          header: 'Success.',
          footer: 'Your SSN has been updated. Currently pending',
          toRoot: true,
          socialSecurity,
        },
        options: {
          bottomTabs: { visible: false },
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
      <SSNUpdateScreenView
        disabled={this.state.disabled}
        socialSecurity={this.state.socialSecurity}
        popBack={this.popBack}
        continue={this.continue}
        digitPressed={this.digitPressed}
        storeRef={this.storeRef}
        inputString={this.state.inputString}
        componentId={this.props.componentId}
      />
    );
  }
}

SSNUpdateScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default SSNUpdateScreen;
