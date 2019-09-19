import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import { Navigation } from 'react-native-navigation';
import connect from 'react-redux/es/connect/connect';
import {
  Animated,
  RefreshControl,
  View,
  SectionList,
  ActivityIndicator,
} from 'react-native';
import NotificationsHeader from './NotificationHeader';
import NoContent from '../../../../components/Base/Views/NoContent';
import NotificationItem from './NotificationItem';
import { Images } from '../../../../themes';
import styles from './styles';
import Scaled from '../../../../themes/Scaled';
import {
  fetchUserNotifications,
  paginateNotifications,
  refreshNotification,
  touchNotification,
  clearBadgeNumber,
  toggleTouched,
} from '../../../../redux/Notifications/actions';
import DoubleTap from '../../../../lib/utils/DoubleTap';
import { triggerHapticFeedback } from '../../../../lib/utils/DeviceUtils';
import noInternetHoc from '../../../../components/NoInternetHOC';

const CONTENT_INSET = 88 / 2 || 64 / 2;
const MIN_TOP = 0;
const MAX_TOP = 100;
const MINIMUM_TO_PAGINATE = 7;
const DEFAULT_TOP = Scaled.screen.width * 0.23;
const NOTIFICATION_SCREEN = 3;
const keyExtractor = item => `NotificationsList.${item.id}`;
const renderHeader = item =>
  item.section.data.length > 0 && (
    <NotificationsHeader header={item.section.title} />
  );

class NotificationsList extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      refreshing: false,
      scrollEnabled: true,
      paginating: false,
      notifications: props.notifications,
      onEndCalledAfterScroll: true,
      mounted: false,
    };
    this.onPress = this.onPress.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.handleOnDrag = this.handleOnDrag.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.onEndReached = this.onEndReached.bind(this);
    this.enableScrolling = this.enableScrolling.bind(this);
    this.disableScrolling = this.disableScrolling.bind(this);
    this.getFirstItem = this.getFirstItem.bind(this);
    this.storeReference = this.storeReference.bind(this);
    this.handleTabSelect = this.handleTabSelect.bind(this);
    this.doubleTap = new DoubleTap();
    Navigation.events().registerBottomTabSelectedListener(this.handleTabSelect);

    // toggle seen notifications:
    this.toggleNotificationsToViewed = this.toggleNotificationsToViewed.bind(
      this,
    );
    // Event handlers
    this.notificationsHandleDidAppear = this.notificationsHandleDidAppear.bind(
      this,
    );
    // Listeners
    Navigation.events().registerComponentDidAppearListener(
      this.notificationsHandleDidAppear,
    );
  }

  static getDerivedStateFromProps(props, state) {
    const updated = state.notifications.some(
      (curr, index, arr) =>
        arr[index].data.length !== props.notifications[index].data.length,
    );
    if (updated) {
      return {
        notifications: props.notifications,
        unviewed: props.unviewed,
      };
    }

    if (props.notificationTouched) {
      return {
        notifications: props.notifications,
      };
    }

    if (props.unviewed !== state.unviewed) {
      return {
        unviewed: props.unviewed,
        notifications: props.notifications,
      };
    }

    return null;
  }

  componentDidMount() {
    const { uuid: uid } = this.props;
    this.props.dispatch(
      fetchUserNotifications({ uid, after: null, limit: 20 }),
    );
  }

  async componentDidUpdate() {
    if (this.totalLength() > 0 && this.state.mounted) {
      const data = this.state.notifications.reduce(
        (acc, curr) => acc.concat(curr.data),
        [],
      );
      this.toggleNotificationsToViewed(data);
    }
    if (this.props.notificationTouched) {
      this.props.dispatch(toggleTouched(false));
    }
  }

  async onPress(item) {
    const { id, touched } = item;
    if (!touched) {
      triggerHapticFeedback();
      await this.props.dispatch(touchNotification(id));
    }
  }

  async onEndReached() {
    const { paginating, refreshing, onEndCalledAfterScroll } = this.state;
    if (paginating || refreshing) return;
    if (!onEndCalledAfterScroll && this.shouldFetch()) {
      await this.setState({
        paginating: true,
        onEndCalledAfterScroll: true,
      });
      const { uuid: uid } = this.props;
      await this.props.dispatch(
        paginateNotifications({
          uid,
          offset: this.totalLength(),
        }),
      );
      await this.setState({ paginating: false });
    }
  }

  async onRefresh() {
    if (this.state.refreshing === true) return;
    this.setState({ refreshing: true });
    const { uuid: uid } = this.props;
    if (this.totalLength() > 0) {
      const notification = this.getFirstItem();
      await this.props.dispatch(
        refreshNotification({
          uid,
          start_key: notification.id,
        }),
      );
      this.setState({ refreshing: false });
    } else {
      await this.props.dispatch(
        fetchUserNotifications({ uid, after: null, limit: 20 }),
      );
      this.setState({ refreshing: false });
    }
  }

  getFirstItem() {
    return this.state.notifications
      .reduce((acc, curr) => acc.concat(curr.data), [])
      .shift();
  }

  shouldFetch() {
    return this.props.totalNotifications > this.totalLength();
  }

  totalLength() {
    return this.state.notifications.reduce(
      (acc, curr) => acc + curr.data.length,
      0,
    );
  }

  enableScrolling() {
    this.setState({ scrollEnabled: true });
  }

  disableScrolling() {
    this.setState({
      scrollEnabled: false,
    });
  }

  handleOnDrag() {
    if (!this.state.onEndCalledAfterScroll) return;
    this.setState({ onEndCalledAfterScroll: false });
  }

  notificationsHandleDidAppear({ componentId }) {
    if (componentId === this.props.componentId) {
      const data = this.state.notifications.reduce(
        (acc, curr) => acc.concat(curr.data),
        [],
      );
      this.toggleNotificationsToViewed(data);
      this.setState({ mounted: true });
    }
  }

  toggleNotificationsToViewed(data) {
    const unviewedNotifications = data
      .filter(item => !item.viewed)
      .map(item => item.id)
      .join('+');
    if (unviewedNotifications) {
      this.props.dispatch(clearBadgeNumber(unviewedNotifications));
    }
  }

  /* eslint no-underscore-dangle: "off" */
  handleTabSelect({ selectedTabIndex }) {
    if (selectedTabIndex === NOTIFICATION_SCREEN) {
      this.doubleTap.registerTap(new Date(), () => {
        if (this.doubleTap.isDoubleTapped() && this.notificationList !== null) {
          this.notificationList._wrapperListRef._listRef.scrollToOffset({
            offset: 0,
          });
        }
      });
    }
  }

  storeReference(ref) {
    this.notificationList = ref;
  }

  renderNoItems() {
    if (this.totalLength() === 0 && !this.state.refreshing) {
      return (
        <View style={styles.noContentContainer}>
          <NoContent
            noResultsText="No Notifications"
            image={Images.notificationBell}
            marginTop="40%"
            loading={this.state.refreshing}
            isLarge
          />
        </View>
      );
    }
    return <View />;
  }

  renderItem({ item, section }) {
    return (
      <NotificationItem
        isSellerApproved={this.props.isSellerApproved}
        item={item}
        sectionTitle={section.title}
        onRightButtonsActivate={this.disableScrolling}
        onRightButtonsDeactivate={this.enableScrolling}
        avatar={this.props.avatar}
        onPress={this.onPress}
        componentId={this.props.componentId}
        isNew={false}
      />
    );
  }

  render() {
    let listTopOffset = this.props.scrollY.interpolate({
      inputRange: [MIN_TOP, MAX_TOP],
      outputRange: [MAX_TOP, MIN_TOP],
      extrapolate: 'clamp',
    });

    if (this.totalLength() < MINIMUM_TO_PAGINATE) {
      listTopOffset = DEFAULT_TOP;
    }
    return (
      <Animated.View
        style={[
          styles.outerContainer,
          { top: listTopOffset, paddingBottom: CONTENT_INSET },
        ]}
      >
        <SectionList
          ref={this.storeReference}
          stickySectionHeadersEnabled={false}
          scrollEnabled={this.state.scrollEnabled}
          renderSectionHeader={renderHeader}
          onEndReached={this.onEndReached}
          onEndReachedThreshold={0.1}
          contentInsetAdjustmentBehavior="never"
          onScrollBeginDrag={this.handleOnDrag}
          style={styles.container}
          renderItem={this.renderItem}
          sections={this.state.notifications}
          initialNumToRender={10}
          keyExtractor={keyExtractor}
          numColumns={1}
          onScroll={this.props.onScroll}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.state.refreshing}
              onRefresh={this.onRefresh}
              tintColor="black"
            />
          }
          ListFooterComponent={
            <View style={styles.activityIndicator}>
              <ActivityIndicator
                color="black"
                animating={this.state.paginating}
              />
            </View>
          }
        />
        {this.renderNoItems()}
      </Animated.View>
    );
  }
}

NotificationsList.defaultProps = {
  scrollY: new Animated.Value(0),
  totalNotifications: -1,
  notifications: [],
};

NotificationsList.propTypes = {
  isSellerApproved: PropTypes.bool.isRequired,
  notificationTouched: PropTypes.bool.isRequired,
  totalNotifications: PropTypes.number,
  uuid: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  scrollY: PropTypes.shape({
    _value: PropTypes.number,
    interpolate: PropTypes.func.isRequired,
  }),
  onScroll: PropTypes.func.isRequired,
  avatar: PropTypes.string.isRequired,
  componentId: PropTypes.string.isRequired,
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      data: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
    }),
  ),
};

const mapStateToProps = state => ({
  notificationTouched: state.notifications.notificationTouched,
  notifications: state.notifications.results,
  unviewed: state.notifications.unviewed,
  totalNotifications: state.notifications.count,
  uuid: state.user.data.uuid,
  avatar: state.user.data.avatar,
  isSellerApproved: state.user.sellerProfile.state === 'approved',
  isConnected: state.network.isConnected,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const wrappedNotificationsList = noInternetHoc(NotificationsList);

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(wrappedNotificationsList);
