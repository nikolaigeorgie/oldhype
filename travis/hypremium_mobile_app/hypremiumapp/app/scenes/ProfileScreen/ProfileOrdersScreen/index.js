import React, { PureComponent } from 'react';
import {
  View,
  Animated,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar/index';
import styles from './styles';
import SortButton from './SortButton';
import ClearHeader from '../../../components/ClearHeader';
import {
  AllOrderStates,
  OrderSortLabels,
  getOrderSortValue,
} from '../../../lib/utils/OrderUtils';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import ModalPicker from '../../../components/Base/Modals/ModalPicker';
import OfferOrderList from '../../../components/Base/Lists/OfferOrderList';
import Fade from '../../../components/Base/Fade';
import { Scaled, Images } from '../../../themes';

const HEADER_TOP_MIN = Scaled.navBarOffset;
const HEADER_TOP_MAX = ifIphoneX(-55) || -70;

class ProfileOrdersScreen extends PureComponent {
  constructor(props) {
    super(props);

    const states = AllOrderStates.join('+');
    this.state = {
      isDown: true,
      searchScrollOffset: new Animated.Value(HEADER_TOP_MIN),
      sortingModalVisible: false,
      states,
      selectedFilter: 'All',
      modalFilter: 'ALL',
      ordersSelected: true,
      didUpdateFilter: false,
    };
    this.scrollAnim = new Animated.Value(0);
    this.onScroll = this.onScroll.bind(this);
    this.registerOrdersListRef = this.registerOrdersListRef.bind(this);
    this.toggleSortingModal = this.toggleSortingModal.bind(this);
    this.selectState = this.selectState.bind(this);
    this.toggleSortButtonVisibility = this.toggleSortButtonVisibility.bind(
      this,
    );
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

  toggleSortButtonVisibility() {
    this.setState({ sortingModalVisible: true });
  }

  sortButton() {
    return (
      <Fade visible={this.state.ordersSelected} speed={300}>
        <SortButton onPress={this.toggleSortButtonVisibility} />
      </Fade>
    );
  }

  animateFeed(searchScrollOffset) {
    Animated.timing(this.state.searchScrollOffset, {
      toValue: searchScrollOffset,
    }).start();
  }

  onScroll(event) {
    const offset = event.nativeEvent.contentOffset.y;
    const diff = offset - this.scrollAnim;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.state.isDown === true) {
        if (offset < 300) {
          return;
        }

        this.setState({ isDown: false });
        this.animateFeed(HEADER_TOP_MAX);
      }
    } else if (Math.abs(diff) > 0) {
      if (this.state.isDown === false) {
        this.setState({ isDown: true });
        this.animateFeed(HEADER_TOP_MIN);
      }
    }

    this.scrollAnim = offset;
  }

  registerOrdersListRef(ref) {
    this.ordersList = ref;
  }

  selectState(value) {
    const didUpdateFilter = value !== this.state.selectedFilter;
    return this.setState({
      modalFilter: value,
      states: getOrderSortValue(value),
      didUpdateFilter,
    });
  }

  render() {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <ClearHeader topOffset={this.state.searchScrollOffset}>
            <SettingsCustomNavBar
              title="My Orders"
              isWhite={false}
              leftImage={Images.backArrowIcon}
              onPressLeft={NavigationActions.pop}
              rightButton={this.sortButton()}
              top={0}
            />
          </ClearHeader>
          <OfferOrderList
            marginTop={Scaled.screen.width * 0.3}
            ref={this.registerOrdersListRef}
            states={this.state.states}
            onScroll={this.onScroll}
          />
          <ModalPicker
            showPicker={this.state.sortingModalVisible}
            onValueChange={this.selectState}
            onClose={this.toggleSortingModal}
            submitButtonText={'Done'}
            selectedValue={this.state.modalFilter}
            fixtures={OrderSortLabels}
          />
        </View>
      </TouchableWithoutFeedback>
    );
  }
}

export default ProfileOrdersScreen;
