import React, { PureComponent } from 'react';
import { View, Animated, FlatList, Text } from 'react-native';
import PropTypes from 'prop-types';
import BorderedButton from '../../../Buttons/BorderedButton/index';
import AddressCard from '../../../ListItems/AddressCard';
import LottieHome from '../../../../Lottie/HomeAnimation/index';
import SpinningCircleLoader from '../../../../Lottie/SpinningCircleLoader/index';
import styles from './styles';

class AddressListView extends PureComponent {
  constructor(props) {
    super(props);
    this.renderAddress = this.renderAddress.bind(this);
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
            ListFooterComponent={
              !this.props.hideFooter && (
                <View style={styles.buttonContainer}>
                  <BorderedButton
                    buttonStyle={styles.buttonStyle}
                    selectedColor={isDark ? '#fff' : '#000'}
                    textStyle={styles.buttonText}
                    title="ADD ADDRESS"
                    onPress={this.props.animateToSearchAddress}
                    isLoading={this.props.sellerRegistrationLoading}
                  />
                </View>
              )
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
          <LottieHome width={250} isDark={isDark} />
          <Text
            style={[styles.noAddressText, { color: this.props.returnColor }]}
          >
            You have no addresses on file
          </Text>
          <View style={styles.borderedButtonContainer}>
            <BorderedButton
              buttonStyle={styles.buttonStyle}
              textStyle={styles.buttonText}
              title="ADD ADDRESS"
              selectedColor={isDark ? '#fff' : '#000'}
              onPress={this.props.animateToSearchAddress}
              isLoading={this.props.sellerRegistrationLoading}
            />
          </View>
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
      zip: PropTypes.number,
    }),
  ),
  isDark: PropTypes.bool.isRequired,
  onClose: PropTypes.func,
  animateToSearchAddress: PropTypes.func.isRequired,
  sellerRegistrationLoading: PropTypes.bool,
  editAddress: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  marginTop: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  returnColor: PropTypes.string.isRequired,
  scrollEnabled: PropTypes.bool.isRequired,
  enableScrolling: PropTypes.func.isRequired,
  disableScrolling: PropTypes.func.isRequired,
  hideFooter: PropTypes.bool.isRequired, // TODO remove when you only use top header
};
AddressListView.defaultProps = {
  addresses: [],
  onClose: () => {},
  sellerRegistrationLoading: false,
  marginTop: 0,
};

export default AddressListView;
