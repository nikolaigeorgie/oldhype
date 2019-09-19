import React, { PureComponent } from 'react';
import { ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import HTMLView from 'react-native-htmlview';
import { connect } from 'react-redux';
import SettingsListHeader from '../ListItems/SettingsListHeader/index';
import { Scaled, Colors } from '../../../themes/index';
import styles from './styles';

class HTMLContainer extends PureComponent {
  constructor(props) {
    super(props);
    const snippets = {
      privacy_policy: props.privacyPolicy,
      terms_of_service: props.tos,
    };

    this.state = {
      text: snippets[props.name],
    };
  }

  render() {
    return (
      <ScrollView>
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
  name: PropTypes.string.isRequired,
  tos: PropTypes.shape({
    content: PropTypes.number.isRequired,
  }).isRequired,
  privacyPolicy: PropTypes.shape({
    content: PropTypes.number.isRequired,
  }).isRequired,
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
