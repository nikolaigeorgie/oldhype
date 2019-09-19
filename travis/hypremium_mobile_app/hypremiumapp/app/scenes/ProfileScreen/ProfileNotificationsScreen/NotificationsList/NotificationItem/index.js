import React, { PureComponent } from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import Swipeable from 'react-native-swipeable';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import NotificationButton from '../NotificationComponents/NotificationButton';
import NotificationDetails from '../NotificationComponents/NotificationDetails';
import NotificationImage from '../NotificationComponents/NotificationImage';
import { Images, Colors, Scaled } from '../../../../../themes';
import { deleteNotification } from '../../../../../redux/User/Data/actions';
import {
  processAvatar,
  profileImage,
} from '../../../../../lib/utils/UserUtils';
import styles from './styles';

class NotificationItem extends PureComponent {
  constructor(props) {
    super(props);
    this.overflow = 'visible';
    this.isDeleted = false;
    this.height = new Animated.Value(Scaled.screen.width * 0.2);
    this.imageWidth = new Animated.Value(Scaled.screen.width / 9);
    this.deleteNotification = this.deleteNotification.bind(this);
    this.onPress = this.onPress.bind(this);
    this.setSwipeableRef = this.setSwipeableRef.bind(this);
  }

  onPress() {
    const {
      item: { entity, type, touched, id },
      toggleAcceptOfferModal,
      onPress,
    } = this.props;

    onPress({ id, touched });

    switch (type) {
      case 'in-stock': {
        const product = { ...entity };
        return NavigationActions.productDetailsLightBox({
          ...product,
          normalPresentation: true,
        });
      }

      case 'order': {
        const order = { listing: { ...entity }, ...entity, isOffer: false };
        return NavigationActions.orderDetails({ data: order });
      }

      case 'offer': {
        const {
          charge_amount: chargeAmount,
          product: { photos_thumb: thumbnail },
        } = entity;

        return toggleAcceptOfferModal(true, {
          price: chargeAmount / 100,
          photo: thumbnail[0],
          item: entity,
        });
      }

      case 'seller_profile':
        return NavigationActions.sellerProfileRedirect();

      case 'listing': {
        const listing = { ...entity };
        return NavigationActions.listingDetails({ data: listing });
      }

      default:
        return () => {};
    }
  }

  setSwipeableRef(ref) {
    this.swipeable = ref;
  }

  async deleteNotification() {
    const { dispatch, notifications } = this.props;
    const { id } = this.props.item;

    this.props.onRightButtonsDeactivate();

    this.isDeleted = true;
    this.overflow = 'hidden';

    if (this.swipeable === null) return;
    await this.swipeable.recenter();
    Animated.parallel([
      Animated.timing(this.height, {
        toValue: 0,
      }),
      Animated.timing(this.imageWidth, {
        toValue: 0,
      }),
    ]).start(() => {
      dispatch(deleteNotification(id, notifications));
    });
  }

  rightButtons() {
    const { isNew } = this.props;
    return [
      <TouchableOpacity
        style={[
          styles.deleteButton,
          {
            backgroundColor: isNew ? 'transparent' : Colors.earlierBackground,
          },
        ]}
        onPress={this.deleteNotification}
      >
        <Image source={Images.minus} style={styles.deleteImage} />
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
        return { uri: entity.product.photos_thumb[0] };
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
        onRightButtonsOpenComplete={this.props.onRightButtonsActivate}
        onRightButtonsCloseComplete={this.props.onRightButtonsDeactivate}
      >
        <TouchableWithoutFeedback onPress={this.onPress}>
          <Animated.View
            style={[
              styles.container,
              { height: this.height, overflow: this.overflow },
              {
                backgroundColor: isNew
                  ? 'transparent'
                  : Colors.earlierBackground,
              },
            ]}
            removeClippedSubviews={this.isDeleted}
          >
            {!touched && (
              <Animated.View
                style={[styles.redDot, { opacity: this.imageWidth }]}
              />
            )}
            <NotificationImage
              image={this.renderPhoto()}
              isOrder={type === 'order'}
              imageDimensions={this.imageWidth}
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
  dispatch: PropTypes.func.isRequired,
  notifications: PropTypes.shape({
    new: PropTypes.arrayOf(
      PropTypes.shape({
        touched: PropTypes.bool,
      }),
    ).isRequired,
    earlier: PropTypes.arrayOf(
      PropTypes.shape({
        touched: PropTypes.bool,
      }),
    ).isRequired,
  }).isRequired,
  item: PropTypes.shape({
    entity: PropTypes.shape({
      asking_price: PropTypes.number,
    }),
    type: PropTypes.string.isRequired,
    message: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
    touched: PropTypes.bool.isRequired,
  }),
  onRightButtonsActivate: PropTypes.func.isRequired,
  onRightButtonsDeactivate: PropTypes.func.isRequired,
  avatar: PropTypes.string.isRequired,
  toggleAcceptOfferModal: PropTypes.func.isRequired,
  onPress: PropTypes.func.isRequired,
  isNew: PropTypes.bool.isRequired,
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

const mapStateToProps = state => ({
  notifications: state.user.data.notifications,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(NotificationItem);
