import React, { PureComponent } from 'react';
import { Alert } from 'react-native';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import PaymentSettingsScreenView from './Views';
import { setDefaultCard } from '../../../redux/User/Data/actions';
import { triggerHapticFeedback } from '../../../lib/utils/DeviceUtils';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import Colors from '../../../themes/Colors';

class PaymentSettingsScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      setDefaultModalVisibility: false,
      selectedCard: null,
    };

    this.showWalletScreenOverlay = this.showWalletScreenOverlay.bind(this);
    this.toggleSetDefaultModal = this.toggleSetDefaultModal.bind(this);
    this.handleSetDefault = this.handleSetDefault.bind(this);
  }

  async handleSetDefault() {
    const { uuid, dispatch } = this.props;
    if (this.state.loading) return;
    await this.setState({ loading: true });
    try {
      await dispatch(setDefaultCard(uuid, this.state.selectedCard.cardId));
      triggerHapticFeedback();
    } catch (e) {
      console.log(e);
    }
    this.toggleSetDefaultModal();
    await this.setState({ loading: false });
  }

  showWalletScreenOverlay() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.transparent,
      },
    });
    Navigation.showOverlay({
      component: {
        name: Routes.WalletScreen,
        options: {
          overlay: {
            interceptTouchOutside: true,
          },
        },
      },
    });
  }

  toggleSetDefaultModal(item = { isDefault: false }) {
    if (item.isDefault) {
      Alert.alert('This is already your default card.');
    } else {
      this.setState({
        setDefaultModalVisibility: !this.state.setDefaultModalVisibility,
        selectedCard: item,
      });
    }
  }

  render() {
    return (
      <PaymentSettingsScreenView
        showWalletScreenOverlay={this.showWalletScreenOverlay}
        toggleSetDefaultModal={this.toggleSetDefaultModal}
        setDefaultModalVisibility={this.state.setDefaultModalVisibility}
        handleSetDefault={this.handleSetDefault}
        componentId={this.props.componentId}
      />
    );
  }
}

PaymentSettingsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  uuid: state.user.data.uuid,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PaymentSettingsScreen);
