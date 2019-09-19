import React, { PureComponent } from 'react';
import { View, Animated, FlatList } from 'react-native';
import PropTypes from 'prop-types';
import AddressCard from '../../../ListItems/AddressCard';
import LottieHome from '../../../../Lottie/HomeAnimation/index';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader/index';
import SettingsListHeaderTouchable from '../../../ListItems/SettingsListHeaderTouchable';
import { Scaled } from '../../../../../themes';
import styles from './styles';
import { triggerHapticFeedback } from '../../../../../lib/utils/DeviceUtils';

class AddressListView extends PureComponent {
  constructor(props) {
    super(props);
    this.renderAddress = this.renderAddress.bind(this);
    this.headerSelectAddAddress = this.headerSelectAddAddress.bind(this);
  }
  renderAddress({ item }) {
    return (
      <AddressCard
        item={item}
        isDark={this.props.isDark}
        callback={this.props.onClose}
        onRightButtonsDeactivate={this.props.enableScrolling}
        onRightButtonsActivate={this.props.disableScrolling}
        editAddress={this.props.editAddress}
      />
    );
  }

  headerSelectAddAddress() {
    triggerHapticFeedback();
    this.props.toggleSearchAddress();
  }

  render() {
    const { isDark, loading } = this.props;

    if (loading) {
      return (
        <Animated.View
          style={[{ marginTop: this.props.marginTop }, styles.container]}
        >
          <View style={styles.simpleLoaderContainer}>
            <SpinningCircleLoader isDark />
          </View>
        </Animated.View>
      );
    }

    if (this.props.addresses.length > 0) {
      return (
        <Animated.View
          style={[{ marginTop: this.props.marginTop }, styles.container]}
        >
          <FlatList
            style={styles.listContainer}
            data={this.props.addresses}
            scrollEnabled={this.props.scrollEnabled}
            keyExtractor={item => `${item.id}`}
            contentInset={{ bottom: 30 }}
            renderItem={this.renderAddress}
            ListHeaderComponent={
              <SettingsListHeaderTouchable
                marginTop={this.props.listHeaderTop}
                item={{ title: 'Add New Address' }}
                onPress={this.headerSelectAddAddress}
              />
            }
          />
        </Animated.View>
      );
    }
    return (
      <Animated.View
        style={[{ marginTop: this.props.marginTop }, styles.container]}
      >
        <View style={styles.noAddressesContainer}>
          <SettingsListHeaderTouchable
            marginTop={this.props.listHeaderTop}
            item={{ title: 'Add New Address' }}
            onPress={this.props.toggleSearchAddress}
          />
          <View style={styles.spacer} />
          <LottieHome width={Scaled.screen.width * 0.5} isDark={isDark} />
        </View>
      </Animated.View>
    );
  }
}

AddressListView.propTypes = {
  addresses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      label: PropTypes.string,
      street_address: PropTypes.string,
      secondary_address: PropTypes.string,
      city: PropTypes.string,
      state: PropTypes.string,
      zip: PropTypes.string,
    }),
  ),
  isDark: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
  toggleSearchAddress: PropTypes.func.isRequired,
  editAddress: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  listHeaderTop: PropTypes.number.isRequired,
  scrollEnabled: PropTypes.bool.isRequired,
  enableScrolling: PropTypes.func.isRequired,
  disableScrolling: PropTypes.func.isRequired,
};
AddressListView.defaultProps = {
  addresses: [],
  onClose: () => {},
  marginTop: 0,
};

export default AddressListView;
