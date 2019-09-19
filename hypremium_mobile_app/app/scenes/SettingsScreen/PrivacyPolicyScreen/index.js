import React, { Component } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import HTMLContainer from '../../../components/Base/HTMLContainer';
import styles from './styles';
import { refreshPrivacyPolicy } from '../../../redux/Static/Contracts/actions';
import SpinningCircleLoader from '../../../components/Lottie/SpinningCircleLoader';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';

const CLOSE_STACK_DELAY = 500;

class PrivacyPolicyScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
    };
    this.fetchPrivacyPolicy = this.fetchPrivacyPolicy.bind(this);
  }

  async componentDidMount() {
    setTimeout(this.fetchPrivacyPolicy, CLOSE_STACK_DELAY);
  }
  async fetchPrivacyPolicy() {
    try {
      await this.props.dispatch(refreshPrivacyPolicy());
    } catch (err) {
      reportError(err);
    }
    this.setState({ loading: false });
  }

  render() {
    if (this.state.loading) {
      return <SpinningCircleLoader isDark isFullScreen />;
    }

    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          isLogo
          headerText="Hypremium."
          isModal={this.props.isModal}
          componentId={this.props.componentId}
        />
        <HTMLContainer name="privacy_policy" />
      </View>
    );
  }
}

PrivacyPolicyScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(PrivacyPolicyScreen);
