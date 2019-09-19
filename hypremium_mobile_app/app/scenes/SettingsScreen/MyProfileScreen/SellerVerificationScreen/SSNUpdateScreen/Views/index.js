import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import SSEntryScreenView from '../../../../../SellerOnBoardingScreen/NewRequestToSellScreens/SSEntryScreen/views';
import styles from './styles';

class SSNUpdateScreenView extends Component {
  render() {
    return (
      <View style={styles.wrapper}>
        <SSEntryScreenView
          disabled={this.props.disabled}
          data={this.props.socialSecurity}
          popBack={this.props.popBack}
          continue={this.props.continue}
          digitPressed={this.props.digitPressed}
          storeRef={this.props.storeRef}
          inputString={this.props.inputString}
        />
      </View>
    );
  }
}

SSNUpdateScreenView.propTypes = {
  disabled: PropTypes.bool.isRequired,
  socialSecurity: PropTypes.string.isRequired,
  popBack: PropTypes.func.isRequired,
  continue: PropTypes.func.isRequired,
  digitPressed: PropTypes.func.isRequired,
  storeRef: PropTypes.func.isRequired,
  inputString: PropTypes.string.isRequired,
};

export default SSNUpdateScreenView;
