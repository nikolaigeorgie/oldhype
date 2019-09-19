import React, { PureComponent } from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  View,
  Alert,
} from 'react-native';
import PropTypes from 'prop-types';
import Swipeable from 'react-native-swipeable';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import NotificationButton from '../NotificationComponents/NotificationButton';
import NotificationDetails from '../NotificationComponents/NotificationDetails';
import NotificationImage from '../NotificationComponents/NotificationImage';
import { Images, Colors, Scaled } from '../../../../../themes';
import {
  processAvatar,
  profileImage,
} from '../../../../../lib/utils/UserUtils';
import styles from './styles';
import Routes from '../../../../../navigation/NavigationRouter/RouteActions/Routes';
import { deleteUserNotification } from '../../../../../redux/Notifications/actions';
import { navigateToProperListingPage } from '../../../../../lib/utils/ListingUtils';
import { safeImage } from '../../../../../lib/utils/ImageUtils';

const CANCELLED_ORDER_MESSAGE = 'The order for your listing has been cancelled';

class NotificationItem extends PureComponent {
  constructor(props) {
    super(props);
    this.overflow = 'visible';
    this.left = new Animated.Value(0);
    this.height = new Animated.Value(Scaled.screen.width * 0.2);
    this.deleteNotification = this.deleteNotification.bind(this);
    this.onPress = this.onPress.bind(this);
    this.setSwipeableRef = this.setSwipeableRef.bind(this);
  }

  async onPress() {
    const {
      item: { entity, type, touched, id, message },
      onPress,
    } = this.props;

    onPress({ id, touched });

    switch (type) {
      case 'in-stock': {
        return this.notificationImage.showLightBox();
      }

      case 'order': {
        const data = { listing: { ...entity }, ...entity, isOffer: false };
        return Navigation.push(this.props.componentId, {
          component: {
            name: Routes.OrderDetails,
            passProps: { data },
            options: {
              bottomTabs: { visible: false },
            },
          },
        });
      }

      case 'offer-buyer': {
        return Navigation.push(this.props.componentId, {
          component: {
            name: Routes.ProfileOffersScreen,
            options: {
              bottomTabs: { visible: false },
            },
            passProps: {
              startOnSentTab: true,
            },
          },
        });
      }

      case 'offer-seller': {
        const {
          size,
          product: { id: productID },
        } = entity;
        return Navigation.push(this.props.componentId, {
          component: {
            name: Routes.ProfileOffersDetailsScreen,
            passProps: {
              productID,
              size,
            },
            options: {
              bottomTabs: { visible: false },
            },
          },
        });
      }

      case 'seller_profile':
        return Navigation.push(this.props.componentId, {
          component: {
            name: Routes.SellerProfileRedirect,
            options: {
              bottomTabs: { visible: false },
            },
          },
        });

      case 'listing': {
        if (message === CANCELLED_ORDER_MESSAGE) {
          Alert.alert(
            'Fraud Prevented',
            'Unfortunately, the buyer of your order has been suspected of fraudulent activity. ' +
              "We've canceled the order and re-listed your item. " +
              'We have also given you two seller points for the inconvenience. ',
            { text: 'continue' },
          );
        } else {
          return navigateToProperListingPage(entity, this.props.componentId);
        }
        break;
      }

      default:
        return () => {};
    }
  }

  setSwipeableRef(ref) {
    this.swipeable = ref;
  }

  async deleteNotification() {
    const { dispatch, sectionTitle } = this.props;
    const { id } = this.props.item;

    this.props.onRightButtonsDeactivate();

    this.overflow = 'hidden';

    if (this.swipeable === null) return;
    await this.swipeable.recenter();
    Animated.timing(this.left, {
      toValue: -500,
      duration: 100,
    }).start();
    Animated.timing(this.height, {
      toValue: 0,
    }).start(() => dispatch(deleteUserNotification(id, sectionTitle)));
  }

  rightButtons() {
    return [
      <TouchableOpacity
        style={[styles.deleteButton]}
        onPress={this.deleteNotification}
      >
        <Image
          source={Images.trashIconThick}
          style={styles.deleteImage}
          resizeMode="contain"
        />
      </TouchableOpacity>,
    ];
  }

  renderPhoto() {
    const {
      item: { entity, type },
    } = this.props;
    switch (type) {
      case 'order':
        return Images.orderBox;
      case 'seller_profile':
        return profileImage(processAvatar(this.props.avatar));
      default:
        return { uri: safeImage(entity.product.photos_thumb) };
    }
  }

  renderButtonText() {
    const {
      item: { type },
    } = this.props;
    switch (type) {
      case 'order':
        return 'Track';
      default:
        return 'View';
    }
  }

  render() {
    const { item, isNew } = this.props;
    const { entity, message, created_at: createdAt, touched, type } = item;
    const { asking_price: askingPrice } = entity;

    return (
      <Swipeable
        autoCloseproductRowContainer
        rightButtons={this.rightButtons()}
        ref={this.setSwipeableRef}
        onSwipeStart={this.props.onRightButtonsActivate}
        onSwipeRelease={this.props.onRightButtonsDeactivate}
      >
        <TouchableWithoutFeedback onPress={this.onPress}>
          <Animated.View
            style={[
              styles.container,
              {
                height: this.height,
                left: this.left,
                backgroundColor: isNew
                  ? Colors.earlierBackground
                  : Colors.white,
              },
            ]}
          >
            {!touched && <Animated.View style={[styles.redDot]} />}
            <NotificationImage
              image={this.renderPhoto()}
              isOrder={type === 'order'}
              product={this.props.item.entity.product}
              isInStock={this.props.item.type === 'in-stock'}
              imageDimensions={Scaled.screen.width / 9}
              componentId={this.props.componentId}
              ref={ref => (this.notificationImage = ref)}
            />
            <NotificationDetails
              title={message}
              date={createdAt}
              price={askingPrice}
              touched={touched}
            />
            {type === 'order' ? (
              <NotificationButton
                entity={entity}
                onPress={this.onPress}
                title={this.renderButtonText()}
              />
            ) : (
              <View style={styles.spacer} />
            )}
          </Animated.View>
        </TouchableWithoutFeedback>
      </Swipeable>
    );
  }
}

NotificationItem.propTypes = {
  sectionTitle: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  item: PropTypes.shape({
    entity: PropTypes.shape({
      asking_price: PropTypes.number,
      product: PropTypes.shape({
        photos: PropTypes.arrayOf(PropTypes.string),
      }),
    }),
    type: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
    touched: PropTypes.bool.isRequired,
  }),
  onRightButtonsActivate: PropTypes.func.isRequired,
  onRightButtonsDeactivate: PropTypes.func.isRequired,
  avatar: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  isNew: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
  isSellerApproved: PropTypes.bool.isRequired,
};

NotificationItem.defaultProps = {
  item: {
    item: {
      entity: {
        asking_price: null,
      },
    },
  },
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(NotificationItem);
