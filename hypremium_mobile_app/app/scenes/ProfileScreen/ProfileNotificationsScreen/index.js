import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import NotificationsList from './NotificationsList';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import styles from './styles';

class ProfileNotificationsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.scrollY = new Animated.Value(0);
    this.clampScrollInit = this.clampScrollInit.bind(this);
  }

  componentDidMount() {
    trackScreenView('ProfileNotificationScreen');
  }

  clampScrollInit() {
    return Animated.event([
      { nativeEvent: { contentOffset: { y: this.scrollY } } },
    ]);
  }

  render() {
    return (
      <View style={styles.container}>
        <SettingsNavBar headerText="Notifications" noBackArrow />
        <NotificationsList
          componentId={this.props.componentId}
          onScroll={this.clampScrollInit()}
          scrollY={this.scrollY}
        />
      </View>
    );
  }
}

ProfileNotificationsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default ProfileNotificationsScreen;
