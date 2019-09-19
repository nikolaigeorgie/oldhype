import React, { PureComponent } from 'react';
import { View, ScrollView } from 'react-native';
import PropTypes from 'prop-types';
import SettingsNavBar from '../../../../components/Base/NavBars/SettingsNavBar';
import SettingsListHeaderTouchable from '../../../../components/Base/ListItems/SettingsListHeaderTouchable';
import CreditCardList from '../../../../components/Base/Lists/CreditCardList';
import AddNewCard from '../../../../components/Base/Modals/AddPaymentModal/AddNewCard';
import BottomPanel from '../../../../components/Base/Modals/BottomPanel';
import { Scaled, Colors } from '../../../../themes';
import styles from './styles';
import AppleAlertModal from '../../../../components/Base/Modals/AppleAlertModal';
import AlertPopup from '../../../../components/Base/Views/AlertPopup';

class PaymentSettingsScreenView extends PureComponent {
  render() {
    return (
      <View style={styles.mainContainer}>
        <SettingsNavBar headerText="Payment Methods" />
        <ScrollView style={styles.scrollContainer}>
          <SettingsListHeaderTouchable
            item={{
              title: 'Add New Card',
            }}
            marginTop={Scaled.settingsNavBarHeight.height} // If this margin changes, ensure to change SettingsNavBar height
            onPress={this.props.toggleAddCardModal}
          />
          <CreditCardList onCardPress={this.props.toggleSetDefaultModal} />
        </ScrollView>
        <BottomPanel
          modalVisibility={this.props.addCardModalVisibility}
          modalHeight="85%"
          closeModal={this.props.toggleAddCardModal}
        >
          <AddNewCard onPressSubmit={this.props.toggleAddCardModal} />
        </BottomPanel>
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
  toggleAddCardModal: PropTypes.func.isRequired,
  addCardModalVisibility: PropTypes.bool.isRequired,
  toggleSetDefaultModal: PropTypes.func.isRequired,
  setDefaultModalVisibility: PropTypes.bool.isRequired,
  handleSetDefault: PropTypes.func.isRequired,
};

export default PaymentSettingsScreenView;
