import React, { PureComponent } from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import SettingsListHeaderTouchable from '../../../../components/Base/ListItems/SettingsListHeaderTouchable';
import CreditCardList from '../../../../components/Base/Lists/CreditCardList';
import { Scaled } from '../../../../themes';
import styles from './styles';
import AppleAlertModal from '../../../../components/Base/Modals/AppleAlertModal';
import AlertPopup from '../../../../components/Base/Views/AlertPopup';

class PaymentSettingsScreenView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar
          headerText="Payment Methods"
          componentId={this.props.componentId}
        />
        <ScrollView
          style={styles.scrollContainer}
          contentInsetAdjustmentBehavior="never"
        >
          <View style={styles.addNewCardContainer}>
            <SettingsListHeaderTouchable
              item={{
                title: 'Add New Card',
              }}
              marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
              onPress={this.props.showWalletScreenOverlay}
            />
          </View>
          <CreditCardList onCardPress={this.props.toggleSetDefaultModal} />
        </ScrollView>
        <AppleAlertModal
          closeModal={this.props.toggleSetDefaultModal}
          modalVisibility={this.props.setDefaultModalVisibility}
        >
          <AlertPopup
            headerText="Set Default Card"
            headerSubtitleText="Would you like for this to be your default payment source?"
            cancelPressed={this.props.toggleSetDefaultModal}
            confirmPressed={this.props.handleSetDefault}
          />
        </AppleAlertModal>
      </View>
    );
  }
}

PaymentSettingsScreenView.propTypes = {
  showWalletScreenOverlay: PropTypes.func.isRequired,
  toggleSetDefaultModal: PropTypes.func.isRequired,
  setDefaultModalVisibility: PropTypes.bool.isRequired,
  handleSetDefault: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default PaymentSettingsScreenView;
