import React, { Component } from 'react';
import { ActionSheetIOS, Alert } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import { updateListingsSort } from '../../../redux/Inventory/Listings/actions';
import SearchScreenHOC from '../../SearchScreenHOC';
import ProfileListingsScreenView from './Views/index';
import Routes from '../../../navigation/NavigationRouter/RouteActions/Routes';
import Colors from '../../../themes/Colors';

const VIEW_DRAFTS = 0;
const VACATION_MODE = 1;

class ProfileListingsScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      pickerIsVisible: false,
      selectedSortValue: 'priceDescending',
    };

    this.sortingFixtures = [
      {
        id: 1,
        label: 'Highest Price',
        value: 'priceDescending',
      },
      {
        id: 2,
        label: 'Lowest Price',
        value: 'priceAscending',
      },
      {
        id: 3,
        label: 'Newest',
        value: 'timePostedDescending',
      },
      {
        id: 4,
        label: 'Oldest',
        value: 'timePostedAscending',
      },
    ];

    this.handleRightButtonPress = this.handleRightButtonPress.bind(this);
    this.handleSortButtonPress = this.handleSortButtonPress.bind(this);
    this.onSortValueChange = this.onSortValueChange.bind(this);
    this.handleSortingModalOnClose = this.handleSortingModalOnClose.bind(this);
    this.notifyIfVacationMode = this.notifyIfVacationMode.bind(this);
    Navigation.events().bindComponent(this);
  }

  onSortValueChange(value) {
    this.setState({ selectedSortValue: value });
  }

  componentDidAppear() {
    Navigation.setDefaultOptions({
      topBar: {
        visible: false,
      },
      layout: {
        backgroundColor: Colors.white,
      },
    });
    this.notifyIfVacationMode();
  }

  notifyIfVacationMode() {
    if (this.props.isVacationMode) {
      Alert.alert(
        'Vacation Mode On',
        'Vacation mode is enabled. Your active listings are not available for purchase.',
      );
    }
  }

  handleSortButtonPress() {
    this.setState({ pickerIsVisible: !this.state.pickerIsVisible });
  }

  handleSortingModalOnClose() {
    const { selectedSortValue } = this.state;
    this.setState({ pickerIsVisible: false });
    const sortstring = selectedSortValue.includes('price')
      ? 'price'
      : 'created';
    const sortorder = selectedSortValue.includes('Ascending') ? 'asc' : 'desc';
    this.props.dispatch(updateListingsSort({ sortstring, sortorder }));
  }

  handleRightButtonPress() {
    const options = {
      options: ['View Drafts', 'Vacation Mode', 'Cancel'],
      cancelButtonIndex: 2,
      title: 'Seller Options',
      tintColor: 'black',
    };
    ActionSheetIOS.showActionSheetWithOptions(options, result => {
      switch (result) {
        case VIEW_DRAFTS:
          Navigation.push(this.props.componentId, {
            component: {
              name: Routes.DraftsScreen,
              passProps: {
                accessedFromCarousal: true,
                listingDetailsInProfile: this.props.componentId,
                isDraft: true,
              },
              options: {
                bottomTabs: { visible: false },
              },
            },
          });
          break;
        case VACATION_MODE:
          Navigation.push(this.props.componentId, {
            component: {
              name: Routes.VacationModeScreen,
              options: {
                bottomTabs: { visible: false },
              },
            },
          });
          break;
        default:
          break;
      }
    });
  }

  render() {
    return (
      <ProfileListingsScreenView
        componentId={this.props.componentId}
        handleRightButtonPress={this.handleRightButtonPress}
        handleSortButtonPress={this.handleSortButtonPress}
        sortingFixtures={this.sortingFixtures}
        showSortPicker={this.state.pickerIsVisible}
        selectedSortValue={this.state.selectedSortValue}
        onSortValueChange={this.onSortValueChange}
        sortingModalOnClose={this.handleSortingModalOnClose}
      />
    );
  }
}

ProfileListingsScreen.propTypes = {
  componentId: PropTypes.string.isRequired,
  dispatch: PropTypes.func.isRequired,
  isVacationMode: PropTypes.bool.isRequired,
};

const mapStateToProps = state => ({
  isVacationMode: state.user.sellerProfile.vacationMode,
  id: state.user.sellerProfile.id,
});

const wrappedMyListings = SearchScreenHOC(ProfileListingsScreen, {
  isMyListings: true,
  title: 'My Listings',
});

export default connect(
  mapStateToProps,
  null,
)(wrappedMyListings);
