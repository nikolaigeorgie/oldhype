import React, { PureComponent } from 'react';
import { View, TouchableWithoutFeedback, Keyboard } from 'react-native';
import PropTypes from 'prop-types';
import styles from './styles';
import { AllOrderStates, OrderSortLabels } from '../../../lib/utils/OrderUtils';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import ModalPicker from '../../../components/Base/Modals/ModalPicker';
import OfferOrderList from '../../../components/Base/Lists/OfferOrderList';
import { Scaled } from '../../../themes';
import SettingsNavBar from '../../../components/Base/NavBars/SettingsNavBar';
import FloatingRoundedButton from '../../../components/Base/Buttons/FloatingRoundedButton';

const keyExtractor = item => `OrdersList.${item.id}`;

class ProfileOrdersScreen extends PureComponent {
  constructor(props) {
    super(props);

    const states = AllOrderStates.join('+');
    this.state = {
      sortingModalVisible: false,
      states,
      selectedFilter: 'All',
      modalFilter: 'ALL',
      didUpdateFilter: false,
    };
    this.registerOrdersListRef = this.registerOrdersListRef.bind(this);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.selectState = this.selectState.bind(this);
    this.toggleSortButtonVisibility = this.toggleSortButtonVisibility.bind(
      this,
    );
    this.closeSortingModal = this.closeSortingModal.bind(this);
  }

  componentDidMount() {
    trackScreenView('ProfileOrdersScreen');
  }

  toggleSortingModal() {
    this.setState({ sortingModalVisible: false });
    const { didUpdateFilter, selectedFilter, modalFilter } = this.state;
    if (didUpdateFilter && selectedFilter !== modalFilter) {
      this.setState({ selectedFilter: modalFilter });
      this.ordersList.getWrappedInstance().resetData();
    }
    this.setState({ didUpdateFilter: false });
  }

  closeSortingModal() {
    this.setState({ sortingModalVisible: false });
  }

  toggleSortButtonVisibility() {
    this.setState({ sortingModalVisible: true });
  }

  registerOrdersListRef(ref) {
    this.ordersList = ref;
  }

  selectState(value) {
    const didUpdateFilter = value !== this.state.selectedFilter;
    return this.setState({
      modalFilter: value,
      states: value,
      didUpdateFilter,
    });
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <SettingsNavBar
            headerText="My Orders"
            componentId={this.props.componentId}
            hasShadow
          />
          <OfferOrderList
            paddingTop={Scaled.screen.width * 0.3}
            noContentTopMargin={Scaled.screen.height * 0.15}
            ref={this.registerOrdersListRef}
            keyExtractor={keyExtractor}
            states={this.state.states}
            componentId={this.props.componentId}
          />
          <FloatingRoundedButton
            title="Filter"
            onPress={this.toggleSortButtonVisibility}
          />
          <ModalPicker
            showPicker={this.state.sortingModalVisible}
            onValueChange={this.selectState}
            onClose={this.toggleSortingModal}
            onBackDropPress={this.closeSortingModal}
            submitButtonText="Done"
            selectedValue={this.state.modalFilter}
            fixtures={OrderSortLabels}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

ProfileOrdersScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
};

export default ProfileOrdersScreen;
