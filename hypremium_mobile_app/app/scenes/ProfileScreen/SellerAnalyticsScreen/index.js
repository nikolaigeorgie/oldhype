import React, { Component } from 'react';
import { Text, View, Image } from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { Images } from '../../../themes';
import styles from './styles';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';

class SellerAnalyticsScreen extends Component {
  constructor(props) {
    super(props);
    this.popBack = this.popBack.bind(this);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  render() {
    return (
      <View style={styles.containerView}>
        <SettingsCustomNavBar
          title="Analytics"
          isWhite={false}
          componentId={this.props.componentId}
          leftImage={Images.backArrowIcon}
          onPressLeft={this.popBack}
        />
        <Text style={styles.comingSoonText}>(Under Construction)</Text>
        <Image
          source={Images.deleteAnalyticsPlaceholder}
          style={styles.analyticsImagePlaceholder}
        />
      </View>
    );
  }
}

SellerAnalyticsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default SellerAnalyticsScreen;
