import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, Animated } from 'react-native';
import { connect } from 'react-redux';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import {
  createNotificationsPaginator,
  readNotifications,
  popToFetchNotifications,
  touchNotification,
} from '../../../redux/User/Data/actions';

import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import NotificationsList from './NotificationsList';
import { reportError } from '../../../redux/Errors/actions';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import OfferModal from '../../../components/Base/Modals/OfferModal';
import styles from './styles';

const MIN_TOP = 0;
const MAX_TOP = 100;

class ProfileNotificationsScreen extends PureComponent {
  constructor(props) {
    super(props);

    const offerObject = {
      price: 0,
      photo: '',
      item: {},
    };

    this.state = {
      loading: true,
      notificationsPaginator: createNotificationsPaginator(),
      refreshing: false,
      showAcceptOfferModal: false,
      offerObject,
    };

    this.scrollY = new Animated.Value(0);
    this.fetchNotifications = this.fetchNotifications.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.clampScrollInit = this.clampScrollInit.bind(this);
    this.renderAcceptOfferModal = this.renderAcceptOfferModal.bind(this);
    this.toggleAcceptOfferModal = this.toggleAcceptOfferModal.bind(this);
    this.onPress = this.onPress.bind(this);
  }

  componentDidMount() {
    this.resetNotifications();
    trackScreenView('ProfileNotificationScreen');
  }

  // TODO find a better use case to refresh the list, ex. if more than 20 unread this won't work.
  componentWillReceiveProps(nextProps) {
    if (nextProps.notifications.unviewed !== 0) {
      this.resetNotifications();
      return null;
    }
    return null;
  }

  async onRefresh() {
    this.setState({ refreshing: true });
    await this.popToRefresh();
    this.setState({ refreshing: false });
  }

  async onPress(item) {
    const { dispatch, notifications } = this.props;
    const { id, touched } = item;

    if (!touched) {
      ReactNativeHapticFeedback.trigger('impactLight', true);
      await dispatch(touchNotification(id, notifications));
    }
  }

  async popToRefresh() {
    const { dispatch, uuid, notifications } = this.props;

    this.setState({ loading: true });
    try {
      await dispatch(popToFetchNotifications(uuid, notifications.new));
    } catch (err) {
      dispatch(reportError(err));
    }
    this.setState({ loading: false });
  }

  async fetchNotifications() {
    const { loading, notificationsPaginator } = this.state;
    const {
      dispatch,
      uuid,
      notifications: { new: recent, earlier },
    } = this.props;

    if (loading || recent.length + earlier.length < 20) return;

    this.setState({ loading: true });
    try {
      const newNotifications = await dispatch(
        notificationsPaginator.appendNextPage(
          { earlier, recent },
          {
            uid: uuid,
          },
        ),
      );

      const unviewedNotifications = newNotifications
        .filter(item => !item.viewed)
        .map(item => item.id)
        .join('+');

      if (unviewedNotifications) {
        await dispatch(readNotifications(unviewedNotifications));
      }
    } catch (err) {
      await dispatch(reportError(err));
    }
    this.setState({ loading: false });
  }

  async resetNotifications() {
    const { dispatch, uuid } = this.props;
    const { notificationsPaginator } = this.state;

    this.setState({ loading: true });
    try {
      const notifications = await dispatch(
        notificationsPaginator.reset({ uid: uuid }),
      );

      const unviewedNotifications = notifications
        .filter(item => !item.viewed)
        .map(item => item.id)
        .join('+');

      if (unviewedNotifications) {
        await dispatch(readNotifications(unviewedNotifications));
      }
    } catch (err) {
      this.setState({ loading: false });
    }
    this.setState({ loading: false });
  }

  clampScrollInit() {
    return Animated.event([
      { nativeEvent: { contentOffset: { y: this.scrollY } } },
    ]);
  }

  toggleAcceptOfferModal(changeOfferState, offerObject) {
    if (changeOfferState === true) {
      this.setState({ offerObject });
    }
    this.setState({ showAcceptOfferModal: !this.state.showAcceptOfferModal });
  }

  renderAcceptOfferModal() {
    const { showAcceptOfferModal, offerObject } = this.state;
    /* TODO: VERIFY WITH EDDY - make sure back-end has updated the notification
       entity to have a listing instead of a product. */
    return (
      <OfferModal
        isVisible={showAcceptOfferModal}
        toggleModal={this.toggleAcceptOfferModal}
        price={offerObject.price}
        photo={offerObject.photo}
        item={offerObject.item}
      />
    );
  }

  render() {
    const listTopOffset = this.scrollY.interpolate({
      inputRange: [MIN_TOP, MAX_TOP],
      outputRange: [MAX_TOP, MIN_TOP],
      extrapolate: 'clamp',
    });
    const { new: newNotifications, earlier } = this.props.notifications;
    const sectionedNotifications = [
      { title: 'New', data: newNotifications },
      { title: 'Earlier', data: earlier },
    ];

    return (
      <View style={styles.container}>
        <SettingsNavBar headerText="Notifications" noBackArrow />
        <NotificationsList
          topOffset={listTopOffset}
          dataLength={newNotifications.length + earlier.length}
          sectionedNotifications={sectionedNotifications}
          onEndReached={this.fetchNotifications}
          onScroll={this.clampScrollInit()}
          refreshing={this.state.refreshing}
          onRefresh={this.onRefresh}
          loading={this.state.loading}
          extraData={this.state.loading}
          avatar={this.props.avatar}
          toggleAcceptOfferModal={this.toggleAcceptOfferModal}
          onPress={this.onPress}
        />
        {this.renderAcceptOfferModal()}
      </View>
    );
  }
}

ProfileNotificationsScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  notifications: PropTypes.shape({
    unviewed: PropTypes.number.isRequired,
    new: PropTypes.arrayOf(
      PropTypes.shape({
        created_at: PropTypes.string.isRequired,
        entity: PropTypes.shape({
          product: PropTypes.shape({
            photos: PropTypes.arrayOf(PropTypes.string),
            id: PropTypes.number,
          }),
        }).isRequired,
        id: PropTypes.number.isRequired,
        message: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        updated_at: PropTypes.string.isRequired,
        touched: PropTypes.bool.isRequired,
      }),
    ),
    earlier: PropTypes.arrayOf(
      PropTypes.shape({
        created_at: PropTypes.string.isRequired,
        entity: PropTypes.shape({
          product: PropTypes.shape({
            photos: PropTypes.arrayOf(PropTypes.string),
            id: PropTypes.number,
          }),
        }).isRequired,
        id: PropTypes.number.isRequired,
        message: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
        updated_at: PropTypes.string.isRequired,
        touched: PropTypes.bool.isRequired,
      }),
    ),
  }).isRequired,
  avatar: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
  notifications: state.user.data.notifications,
  avatar: state.user.data.avatar,
  currentTabBarItem: state.styles.currentTabBarItem,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ProfileNotificationsScreen);
