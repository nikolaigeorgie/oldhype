import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated, StatusBar, View } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import TabIcon from './TabIcon';
import NotificationTabIcon from './NotificationTabIcon';
import { Images } from '../../themes';
import ProfileTabIcon from '../../components/ProfileTabIcon';
import styles from './styles';
import { tabBarSwitched } from '../../redux/Styles/actions';

class TabBar extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      tabBarBottom: new Animated.Value(0),
    };
    this.searchTabOnPress = this.searchTabOnPress.bind(this);
    this.sellTabOnPress = this.sellTabOnPress.bind(this);
    this.notificationTabOnPress = this.notificationTabOnPress.bind(this);
    this.profileTabOnPress = this.profileTabOnPress.bind(this);
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.tabBarBottom !== prevState.tabBarBottom) {
      Animated.timing(prevState.tabBarBottom, {
        toValue: nextProps.tabBarBottom,
      }).start();
    }
    return null;
  }

  searchTabOnPress() {
    this.props.jumpTo('search');
    this.props.dispatch(tabBarSwitched(1));
  }

  sellTabOnPress() {
    this.props.jumpTo('listingFunnelStack');
    this.props.dispatch(tabBarSwitched(2));
  }

  notificationTabOnPress() {
    this.props.jumpTo('profileNotificationsStack');
    this.props.dispatch(tabBarSwitched(3));
  }

  profileTabOnPress() {
    if (this.props.authenticated) {
      this.props.jumpTo('profileStack');
      this.props.dispatch(tabBarSwitched(4));
      return;
    }
    NavigationActions.popTo('launchScreen');
  }

  render() {
    return (
      <Animated.View
        style={[styles.tabBarContainer, { bottom: this.state.tabBarBottom }]}
      >
        <StatusBar hidden={false} />
        <View style={styles.tabIconContainer}>
          <TabIcon
            index={0}
            currentIndex={this.props.navigation.state.index}
            unselectedTabImage={Images.homeTabIconUnselected}
            selectedTabImage={Images.homeTabIconSelected}
            onPress={() => {
              this.props.jumpTo('storeScreen');
              this.props.dispatch(tabBarSwitched(0));
            }}
          />
        </View>
        <View style={styles.tabIconContainer}>
          <TabIcon
            index={1}
            currentIndex={this.props.navigation.state.index}
            unselectedTabImage={Images.searchTabUnselectedIcon}
            selectedTabImage={Images.searchTabSelectedIcon}
            onPress={this.searchTabOnPress}
          />
        </View>
        <View style={styles.tabIconContainer}>
          <TabIcon
            index={2}
            currentIndex={this.props.navigation.state.index}
            unselectedTabImage={Images.unselectedSellItem}
            selectedTabImage={Images.sellItem}
            onPress={this.sellTabOnPress}
          />
        </View>
        <View style={styles.tabIconContainer}>
          <NotificationTabIcon
            index={3}
            currentIndex={this.props.navigation.state.index}
            unselectedTabImage={Images.bellTabUnselectedIcon}
            selectedTabImage={Images.bellTabSelectedIcon}
            onPress={this.notificationTabOnPress}
          />
        </View>
        <View style={styles.tabIconContainer}>
          <ProfileTabIcon
            index={4}
            tabImage={
              this.props.authenticated
                ? this.props.avatar
                : Images.tabBarAccount
            }
            currentIndex={this.props.navigation.state.index}
            onPress={this.profileTabOnPress}
            authenticated={this.props.authenticated}
          />
        </View>
      </Animated.View>
    );
  }
}

TabBar.propTypes = {
  navigation: PropTypes.shape({
    state: PropTypes.shape({
      index: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
  jumpTo: PropTypes.func.isRequired,
  avatar: PropTypes.string,
  tabBarBottom: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.shape({
      value: PropTypes.number,
    }),
  ]).isRequired,
  authenticated: PropTypes.bool.isRequired,
  dispatch: PropTypes.func.isRequired,
};

TabBar.defaultProps = {
  avatar: '',
};

const mapStateToProps = state => ({
  tabBarBottom: state.styles.tabBarBottom,
  avatar: state.user.data.avatar,
  authenticated: state.core.authenticated,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(TabBar);
