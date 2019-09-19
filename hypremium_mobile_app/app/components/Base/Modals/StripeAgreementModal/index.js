import React, { PureComponent } from 'react';
import { View, WebView } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../NavBars/SettingsNavBar';
import styles from './styles';

class StripeAgreementModal extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
    };
    this.webViewLoaded = this.webViewLoaded.bind(this);
  }

  webViewLoaded() {
    this.setState({ loading: false });
  }

  render() {
    return (
      <View style={styles.stripeModalWrapper}>
        <SettingsNavBar
          componentId={this.props.componentId}
          headerText="Hypremium."
          isModal
        />
        <WebView
          style={styles.webView}
          source={{ uri: 'https://stripe.com/us/legal' }}
          startInLoadingState
        />
      </View>
    );
  }
}

StripeAgreementModal.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default StripeAgreementModal;
