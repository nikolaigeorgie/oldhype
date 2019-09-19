import React, { PureComponent } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SafariView from 'react-native-safari-view';
import { Images, Scaled } from '../../../../../themes';
import styles from './styles';
import { getOrderByListing } from '../../../../../redux/Shipping/Orders/actions';
import { reportError } from '../../../../../redux/Errors/actions';
import SettingsCustomNavBar from '../../../../../components/Base/NavBars/SettingsCustomNavBar';
import WhiteButton from '../../../../../components/Base/Buttons/WhiteButton';
import TrackingNumberButton from './TrackingNumberButton';
import FullScreenSpinningLoader from '../../../../../components/Lottie/Loaders/FullScreenSpinningLoader';

class ShipmentInformationScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      labelUrl: props.labelUrl,
      trackingNumber: props.trackingNumber,
      trackingUrlProvider: props.trackingUrlProvider,
      showContent: !!props.labelUrl,
    };

    this.loadShippingData = this.loadShippingData.bind(this);
    this.openTrackingUrl = this.openTrackingUrl.bind(this);
  }

  componentDidMount() {
    if (!this.state.showContent) {
      this.attemptToGetData = setInterval(this.loadShippingData, 500);
    }
  }

  async loadShippingData() {
    const { dispatch, id } = this.props;
    try {
      const order = await dispatch(getOrderByListing(id));
      const {
        label_url: labelUrl,
        tracking_number: trackingNumber,
        tracking_url_provider: trackingUrlProvider,
      } = order.inbound_shipment;

      if (labelUrl) {
        this.setState({
          labelUrl,
          trackingNumber,
          trackingUrlProvider,
          showContent: true,
        });
        clearInterval(this.attemptToGetData);
      }
    } catch (err) {
      reportError(err);
    }
  }

  openTrackingUrl() {
    SafariView.isAvailable().then(
      SafariView.show({
        url: this.state.trackingUrlProvider,
        fromBottom: true,
      }),
    );
  }

  render() {
    const { labelUrl, trackingNumber } = this.state;

    return (
      <View style={styles.containerView}>
        <SettingsCustomNavBar
          onPressLeft={NavigationActions.pop}
          leftImage={Images.backArrowIcon}
          title="Tracking Info"
          isWhite={false}
          top={0}
          marginTop={Scaled.navBarOffset}
        />
        {this.state.showContent ? (
          <View style={styles.trackingContainer}>
            <TrackingNumberButton
              text={trackingNumber}
              onPress={this.openTrackingUrl}
            />
            <TouchableOpacity style={styles.imageContainer}>
              <Image
                style={styles.shippingLabel}
                resizeMode="contain"
                source={{ uri: labelUrl }}
              />
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <View style={styles.bottomButtonContainer}>
              <WhiteButton
                text="EMAIL"
                onPress={() => {}}
                widthPercentage="44%"
              />
              <WhiteButton
                text="PRINT"
                onPress={() => {}}
                widthPercentage="44%"
              />
            </View>
          </View>
        ) : (
          <FullScreenSpinningLoader />
        )}
      </View>
    );
  }
}

ShipmentInformationScreen.propTypes = {
  labelUrl: PropTypes.string,
  trackingNumber: PropTypes.string,
  trackingUrlProvider: PropTypes.string,
  id: PropTypes.number.isRequired,
};

ShipmentInformationScreen.defaultProps = {
  labelUrl: '',
  trackingNumber: '',
  trackingUrlProvider: '',
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(ShipmentInformationScreen);
