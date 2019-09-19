import React, { PureComponent } from 'react';
import { ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import HTMLView from 'react-native-htmlview';
import { connect } from 'react-redux';
import SettingsListHeader from '../ListItems/SettingsListHeader/index';
import { Scaled, Colors } from '../../../themes/index';
import styles from './styles';
import {
  requestTermsOfService,
  receivedTermsOfService,
} from '../../../redux/Static/Contracts/actions';

class HTMLContainer extends PureComponent {
  constructor(props) {
    super(props);
    const snippets = {
      privacy_policy: props.privacyPolicy,
      terms_of_service: props.tos,
    };

    this.state = {
      snippets,
      text: snippets[props.name],
    };
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (prevState[nextProps.name] === nextProps[nextProps.name]) {
      return {
        name: nextProps[nextProps.name],
      };
    }
    return null;
  }

  async componentDidMount() {
    const termsOfService = await this.props.dispatch(requestTermsOfService());
    await this.props.dispatch(receivedTermsOfService(termsOfService));
  }

  render() {
    return (
      <ScrollView contentInsetAdjustmentBehavior="never">
        <SettingsListHeader
          item={{
            title:
              this.props.name === 'terms_of_service'
                ? 'Terms of Service'
                : 'Privacy Policy',
          }}
          noImage
          marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
        />
        <HTMLView
          value={this.state.text}
          stylesheet={{
            h1: [styles.h1, this.props.isDark && { color: Colors.lightGray }],
            div: [styles.div, this.props.isDark && { color: Colors.lightGray }],
          }}
        />
      </ScrollView>
    );
  }
}

HTMLContainer.propTypes = {
  dispatch: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  tos: PropTypes.string.isRequired,
  privacyPolicy: PropTypes.string.isRequired,
  isDark: PropTypes.bool,
};

HTMLContainer.defaultProps = {
  isDark: true,
};

const mapStateToProps = state => ({
  tos: state.static.contracts.termsOfService.content,
  privacyPolicy: state.static.contracts.privacyPolicy.content,
});

export default connect(mapStateToProps)(HTMLContainer);
