import React, { Component } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import HTMLContainer from '../../../components/Base/HTMLContainer';
import styles from './styles';
import SpinningCircleLoader from '../../../components/Lottie/SpinningCircleLoader';
import { refreshTermsOfService } from '../../../redux/Static/Contracts/actions';
import { reportError } from '../../../lib/utils/ErrorHandling/ErrorHandling';

const CLOSE_STACK_DELAY = 500;

class TermsOfServiceScreen extends Component {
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
      await this.props.dispatch(refreshTermsOfService());
    } catch (err) {
      reportError(err);
    }
    this.setState({ loading: false });
  }

  renderMainView() {
    if (this.state.loading) {
      return <SpinningCircleLoader isDark isFullScreen />;
    }
    return <HTMLContainer name="terms_of_service" />;
  }

  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Hypremium."
          componentId={this.props.componentId}
          isLogo
        />
        {this.renderMainView()}
      </View>
    );
  }
}

TermsOfServiceScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(TermsOfServiceScreen);
