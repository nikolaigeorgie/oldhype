import React, { PureComponent } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Image from 'react-native-fast-image';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import SafariView from 'react-native-safari-view';
import { Navigation } from 'react-native-navigation';
import { Images } from '../../../../../themes';
import styles from './styles';
import {
  getInboundShipmentFrom,
  sendEmail,
} from '../../../../../redux/Shipping/InboundShipments/actions';
import SettingsCustomNavBar from '../../../../../components/Base/NavBars/SettingsCustomNavBar';
import WhiteButton from '../../../../../components/Base/Buttons/WhiteButton';
import TrackingNumberButton from './TrackingNumberButton';
import FullScreenSpinningLoader from '../../../../../components/Lottie/Loaders/FullScreenSpinningLoader';
import {
  oneButtonAlert,
  twoButtonAlert,
} from '../../../../../lib/utils/AlertUtils';

class ShipmentInformationScreen extends PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      labelUrl: props.labelUrl,
      trackingNumber: props.trackingNumber,
      trackingUrlProvider: props.trackingUrlProvider,
      showContent: props.labelUrl !== '',
    };
    this.loadShippingData = this.loadShippingData.bind(this);
    this.openTrackingUrl = this.openTrackingUrl.bind(this);
    this.popBack = this.popBack.bind(this);
    this.sendEmail = this.sendEmail.bind(this);
  }

  async componentDidMount() {
    if (!this.props.isOutboundShipment) {
      await this.loadShippingData();
    }
  }

  async sendEmail() {
    const { email, orderNumber: id } = this.props;
    const response = await this.props.dispatch(sendEmail({ id }));
    if (response.success) {
      oneButtonAlert('', `sent to ${email}`, { text: 'Continue' });
    } else {
      twoButtonAlert(
        '',
        'email failed to send',
        { text: 'Close' },
        { text: 'Retry', onPress: this.sendEmail },
      );
    }
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  async loadShippingData() {
    const { dispatch, orderNumber } = this.props;
    try {
      const shippingInfo = await dispatch(getInboundShipmentFrom(orderNumber));
      const {
        label_url: labelUrl,
        tracking_number: trackingNumber,
        tracking_url_provider: trackingUrlProvider,
      } = shippingInfo;

      if (labelUrl) {
        this.setState({
          labelUrl,
          trackingNumber,
          trackingUrlProvider,
          showContent: true,
        });
      }
    } catch (err) {
      const message =
        'Error retrieving shipment information. Check network connectivity';
      twoButtonAlert(
        'Sorry',
        message,
        { text: 'Close', onPress: () => this.popBack() },
        { text: 'Retry', onPress: () => this.loadShippingData() },
      );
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
          onPressLeft={this.popBack}
          leftImage={Images.backArrowIcon}
          title="Tracking Info"
          isWhite={false}
          isPushingContentDown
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
                onError={this.loadShippingData}
              />
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <View style={styles.bottomButtonContainer}>
              {!this.props.isOutboundShipment && (
                <WhiteButton
                  text="RESEND EMAIL"
                  onPress={this.sendEmail}
                  widthPercentage="50%"
                />
              )}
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
  orderNumber: PropTypes.string,
  trackingNumber: PropTypes.string,
  trackingUrlProvider: PropTypes.string,
  componentId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  isOutboundShipment: PropTypes.bool,
};

ShipmentInformationScreen.defaultProps = {
  orderNumber: '',
  labelUrl: '',
  trackingNumber: '',
  trackingUrlProvider: '',
  isOutboundShipment: false,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

const mapStateToProps = state => ({
  email: state.user.data.email,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ShipmentInformationScreen);
