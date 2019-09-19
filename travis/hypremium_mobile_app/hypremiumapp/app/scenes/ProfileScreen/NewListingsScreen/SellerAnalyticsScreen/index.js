import React, { Component } from 'react';
import { Text, SafeAreaView, Image } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { Images } from '../../../../themes';
import styles from './styles';
import SettingsCustomNavBar from '../../../../components/Base/NavBars/SettingsCustomNavBar';

class SellerAnalyticsScreen extends Component {
  render() {
    return (
      <SafeAreaView style={styles.containerView}>
        <SettingsCustomNavBar
          title="Analytics"
          isWhite={false}
          leftImage={Images.backArrowIcon}
          onPressLeft={NavigationActions.pop}
        />
        <Text style={styles.comingSoonText}>(Under Construction)</Text>
        <Image
          source={Images.deleteAnalyticsPlaceholder}
          style={styles.analyticsImagePlaceholder}
        />
      </SafeAreaView>
    );
  }
}

export default SellerAnalyticsScreen;
