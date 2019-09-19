import React, { PureComponent } from 'react';
import { TouchableOpacity, Image, Animated } from 'react-native';
import PropTypes from 'prop-types';
import Swipeable from 'react-native-swipeable';
import { connect } from 'react-redux';
import AddressCardView from './AddressCardView';
import darkStyles from './darkStyles';
import whiteStyles from './whiteStyles';
import { Images, Scaled } from '../../../../themes';
import styles from '../../../../scenes/ProfileScreen/ProfileNotificationsScreen/NotificationsList/NotificationItem/styles';
import { deleteAddress } from '../../../../redux/Shipping/Addresses/actions';
import { updateUserDefaultAddress } from '../../../../redux/User/Data/actions';
import { updateSellerListingsAddress } from '../../../../redux/Inventory/Listings/actions';
import AppleAlertModal from '../../Modals/AppleAlertModal';
import AlertPopup from '../../Views/AlertPopup';

class AddressCard extends PureComponent {
  constructor(props) {
    super(props);

    this.changeDefaultAddressText =
      props.sellerId > 0
        ? 'Are you sure you want to make this your default address? This will update your return address to all live listings.'
        : 'Are you sure you want to make this your default address?';

    this.state = {
      changeDefaultAddressModalVisible: false,
      loading: false,
    };

    this.containerRight = new Animated.Value(0);
    this.closeButtonRight = new Animated.Value(-10);
    this.height = new Animated.Value(Scaled.screen.width * 0.4);
    this.marginTop = new Animated.Value(Scaled.screen.width * 0.01);

    this.themedStyling = props.isDark ? darkStyles : whiteStyles;
    this.selected = props.item.id === props.defaultAddress;
    this.deleteAnimation = this.deleteAnimation.bind(this);
    this.changeDefaultAddress = this.changeDefaultAddress.bind(this);
    this.editAddress = this.editAddress.bind(this);
    this.cancelChangeDefault = this.cancelChangeDefault.bind(this);
    this.deleteAddress = this.deleteAddress.bind(this);
    this.registerSwipeableRef = this.registerSwipeableRef.bind(this);
    this.changeDefaultAddress = this.changeDefaultAddress.bind(this);
    this.showChangeDefaultModal = this.showChangeDefaultModal.bind(this);
    this.renderLabelText = this.renderLabelText.bind(this);
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.defaultAddress !== this.props.defaultAddress) {
      this.selected = this.props.item.id === nextProps.defaultAddress;
    }
  }

  editAddress() {
    this.props.editAddress(this.props.item);
  }

  rightButtons() {
    return [
      <Animated.View style={{ right: this.closeButtonRight }}>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={this.deleteAddress}
        >
          <Image source={Images.minus} style={styles.deleteImage} />
        </TouchableOpacity>
      </Animated.View>,
    ];
  }

  registerSwipeableRef(ref) {
    this.swipeable = ref;
  }

  deleteAddress() {
    this.swipeable.recenter();
    this.props.onRightButtonsDeactivate();
    if (this.selected) {
      this.setState({ changeDefaultAddressModalVisible: true });
    } else {
      this.deleteAnimation();
    }
  }

  cancelChangeDefault() {
    this.setState({ changeDefaultAddressModalVisible: false });
  }

  async deleteAnimation() {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(this.containerRight, {
          toValue: 500,
        }),
        Animated.timing(this.closeButtonRight, {
          toValue: -200,
        }),
      ]),
      Animated.parallel([
        Animated.timing(this.height, {
          toValue: 0,
        }),
        Animated.timing(this.marginTop, {
          toValue: 0,
        }),
      ]),
    ]).start(() => {
      const {
        dispatch,
        item: { id },
        addresses,
      } = this.props;

      dispatch(deleteAddress(id, addresses));
    });
  }

  async changeDefaultAddress() {
    if (this.selected) {
      this.setState({ changeDefaultAddressModalVisible: false });
    } else {
      const {
        dispatch,
        uuid,
        item: { id },
        sellerId,
      } = this.props;

      this.setState({ loading: true });
      try {
        await dispatch(updateUserDefaultAddress(uuid, id));
        this.setState({
          loading: false,
          changeDefaultAddressModalVisible: false,
        });

        if (sellerId !== 0) {
          await dispatch(updateSellerListingsAddress(id, sellerId));
        }
      } catch (err) {
        // TODO: handle error
        this.setState({ loading: false });
      }
    }
  }

  showChangeDefaultModal() {
    if (this.selected) return;
    this.setState({ changeDefaultAddressModalVisible: true });
  }

  renderChangeAddressText() {
    if (this.selected) {
      return 'Your default address cannot be deleted.';
    }
    return this.changeDefaultAddressText;
  }

  renderLabelText() {
    const {
      item: { label },
    } = this.props;

    if (this.selected) return 'Default Address';
    if (label) return label;
    return 'Other Address';
  }

  render() {
    return (
      <Swipeable
        rightButtons={this.rightButtons()}
        onRightButtonsOpenComplete={this.props.onRightButtonsActivate}
        onRightButtonsCloseComplete={this.props.onRightButtonsDeactivate}
        onRef={this.registerSwipeableRef}
      >
        <AddressCardView
          changeDefaultAddress={this.showChangeDefaultModal}
          right={this.containerRight}
          height={this.height}
          marginTop={this.marginTop}
          styles={this.themedStyling}
          item={this.props.item}
          callback={this.props.callback}
          selected={this.selected}
          editAddress={this.editAddress}
          isDark={this.props.isDark}
          loading={this.state.loading}
          labelText={this.renderLabelText()}
        />
        <AppleAlertModal
          closeModal={this.cancelChangeDefault}
          modalVisibility={this.state.changeDefaultAddressModalVisible}
        >
          <AlertPopup
            headerText="Default Address"
            headerSubtitleText={this.renderChangeAddressText()}
            cancelPressed={this.cancelChangeDefault}
            confirmPressed={this.changeDefaultAddress}
            oneButton={this.selected}
          />
        </AppleAlertModal>
      </Swipeable>
    );
  }
}

AddressCard.propTypes = {
  onRightButtonsActivate: PropTypes.func.isRequired,
  onRightButtonsDeactivate: PropTypes.func.isRequired,
  item: PropTypes.shape({
    id: PropTypes.number,
    label: PropTypes.string,
    addressee: PropTypes.string,
    street_address: PropTypes.string,
    city: PropTypes.string,
    state: PropTypes.string,
    zip: PropTypes.number,
  }).isRequired,
  callback: PropTypes.func.isRequired,
  isDark: PropTypes.bool,
  defaultAddress: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
      street_address: PropTypes.string,
      secondary_address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.number,
    }),
  ).isRequired,
  editAddress: PropTypes.func.isRequired,
  sellerId: PropTypes.number.isRequired,
};

AddressCard.defaultProps = {
  isDark: true,
};

const mapStateToProps = state => ({
  defaultAddress: state.user.data.defaultAddress,
  addresses: state.shipping.addresses.data.results,
  uuid: state.user.data.uuid,
  sellerId: state.user.sellerProfile.id,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddressCard);
