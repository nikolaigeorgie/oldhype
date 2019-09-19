import React, { Component } from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import styles from '../../views/styles';
import SettingsNavBar from '../../../../../components/Base/NavBars/SettingsNavBar';
import SettingsList from '../../../../../components/Base/Lists/SettingsList';

class SellerVerificationScreenView extends Component {
  render() {
    return (
      <View style={styles.wrapper}>
        <View style={styles.componentsContainer}>
          <SettingsNavBar
            headerText="Settings"
            componentId={this.props.componentId}
          />
          <SettingsList headers={this.props.headers} data={this.props.data} />
        </View>
      </View>
    );
  }
}

SellerVerificationScreenView.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        action: PropTypes.func.isRequired,
      }).isRequired,
    ).isRequired,
  ).isRequired,
  componentId: PropTypes.string.isRequired,
  headers: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

export default SellerVerificationScreenView;
