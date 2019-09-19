/* eslint-disable arrow-body-style */
import React, { Component } from 'react';
import InventoryService from 'hypremium-sdk/services/inventory';
import PropTypes from 'prop-types';
import {
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  Keyboard,
  Animated,
  Text,
  LayoutAnimation,
  View,
  ActionSheetIOS,
} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { Navigation } from 'react-native-navigation';
import SearchBar from './SearchBar';
import { Scaled, Images } from '../../themes';
import { triggerMediumHapticFeedback } from '../../lib/utils/DeviceUtils';
import { springAnimation } from '../../lib/utils/AnimationUtils';
import SearchResultsScreen from './SearchResultsScreen';
import { reportError } from '../../lib/utils/ErrorHandling/ErrorHandling';
import ClearHeader from '../../components/ClearHeader';
import Routes from '../../navigation/NavigationRouter/RouteActions/Routes';
import MyListingsSearchScreen from './MyListingsSearchScreen';
import { saveSearchQuery } from '../../lib/utils/SearchingUtils';
import styles from './styles';

const damping = 15;
const stiffness = 92;
const VIEW_DRAFTS = 0;
const VACATION_MODE = 1;

const SearchScreenHOC = (
  WrappedComponent,
  settings = {
    isSearchScreen: false,
    isMyListings: false,
    title: 'List an Item',
  },
) => {
  return class extends Component {
    constructor(props) {
      super(props);
      this.state = {
        query: '',
        isShrunk: false,
        loading: false,
        paginating: false,
        refreshing: false,
        data: [],
        count: 0,
      };

      this.handleRightButtonPress = this.handleRightButtonPress.bind(this);
      this.handleOnPress = this.handleOnPress.bind(this);
      this.updateQuery = this.updateQuery.bind(this);
      this.clearText = this.clearText.bind(this);
      this.animateSearchBar = this.animateSearchBar.bind(this);
      this.dropSearchBar = this.dropSearchBar.bind(this);
      this.renderView = this.renderView.bind(this);
      this.animatedValue = new Animated.Value(0);
      this.headerOpacity = new Animated.Value(1);
      this.searchForProduct = this.searchForProduct.bind(this);
      this.onRefresh = this.onRefresh.bind(this);
      this.triggerPagination = this.triggerPagination.bind(this);
      this.paginateData = this.paginateData.bind(this);
      this.handleModalFieldPress = this.handleModalFieldPress.bind(this);
      this.applyPageFilter = this.applyPageFilter.bind(this);
      this.storeRef = this.storeRef.bind(this);
      this.regularSearch = this.regularSearch.bind(this);
      this.myListingsSearch = this.myListingsSearch.bind(this);
      this.triggerSearch = this.triggerSearch.bind(this);
    }

    componentDidMount() {
      return LayoutAnimation.configureNext(springAnimation);
    }

    componentWillUpdate() {
      return LayoutAnimation.configureNext(springAnimation);
    }

    componentWillUnmount() {
      return LayoutAnimation.configureNext(null);
    }

    async onRefresh() {
      await this.searchForProduct('refreshing');
    }

    storeRef(ref) {
      this.wrappedView = ref;
    }

    async triggerPagination() {
      if (this.state.paginating && this.state.count > this.state.data.length)
        return;
      await this.setState({ paginating: true });
      await this.paginateData();
    }

    async paginateData() {
      const { dispatch } = this.props;
      const { query, data: currentData } = this.state;
      try {
        const searchResult = await dispatch(
          InventoryService.products.search({
            q: query,
            offset: currentData.length,
            availability: 'all',
          }),
        );
        const data = searchResult.results;
        const idSet = new Set();
        const combinedData = currentData.concat(data).reduce((acc, curr) => {
          if (idSet.has(curr.id)) {
            return acc;
          }
          idSet.add(curr.id);
          return [...acc, curr];
        }, []);
        await this.setState({
          paginating: false,
          data: combinedData,






        });
      } catch (err) {
        reportError(err);
        await this.setState({ paginating: false });
      }
    }

    async triggerSearch() {
      if (!settings.isMyListings) {
        await this.searchForProduct();
      }
    }

    async searchForProduct(key = 'loading') {
      const { query } = this.state;
      const { categories, brands } = this.props;
      await saveSearchQuery(query, brands, categories);
      Keyboard.dismiss();
      this.setState({ [key]: true });
      try {
        const searchResult = await this.props.dispatch(
          InventoryService.products.search({ q: query, availability: 'all' }),
        );
        const data = searchResult.results;
        await this.setState({
          [key]: false,
          isMounted: true,
          data,
          count: searchResult.count,
        });
      } catch (err) {
        this.setState({
          [key]: false,
        });
        reportError(err);
      }
    }

    async handleModalFieldPress(query) {
      await this.setState({ query });
      if (!settings.isSearchScreen) {
        await this.setState({ data: [] });
        await this.searchForProduct();
      }
    }

    async animateSearchBar() {
      if (this.state.isShrunk) return;
      await this.setState(prevState => ({
        isShrunk: !prevState.isShrunk,
      }));
      triggerMediumHapticFeedback();
      Animated.parallel([
        Animated.spring(this.animatedValue, {
          toValue: 1,
          stiffness,
          damping,
          userNativeDriver: true,
        }),
        Animated.spring(this.headerOpacity, {
          toValue: 0,
          duration: 500,
          userNativeDriver: true,
        }),
      ]).start();
    }

    async dropSearchBar() {
      if (!this.state.isShrunk) return;
      Keyboard.dismiss();
      await this.setState(prevState => ({
        isShrunk: !prevState.isShrunk,
        query: '',
        data: [],
      }));
      triggerMediumHapticFeedback();
      Animated.parallel([
        Animated.spring(this.animatedValue, {
          toValue: 0,
          stiffness,
          damping,
          userNativeDriver: true,
        }),
        Animated.spring(this.headerOpacity, {
          toValue: 1,
          duration: 500,
          userNativeDriver: true,
        }),
      ]).start();
    }

    updateQuery(query) {
      this.setState({ query });
    }

    clearText() {
      this.setState({
        query: '',
      });
    }

    applyPageFilter(filters) {
      if (this.wrappedView) {
        this.wrappedView.applyFilters(filters);
      }
    }

    async handleOnPress() {
      await Navigation.pop(this.props.componentId);
    }

    handleRightButtonPress() {
      const options = {
        options: ['View Drafts', 'Vacation Mode', 'Cancel'],
        cancelButtonIndex: 2,
        title: 'Seller Options',
        tintColor: 'black',
      };
      const { componentId } = this.props;
      ActionSheetIOS.showActionSheetWithOptions(options, result => {
        switch (result) {
          case VIEW_DRAFTS:
            Navigation.push(componentId, {
              component: {
                name: Routes.DraftsScreen,
                passProps: {
                  accessedFromCarousal: true,
                  listingDetailsInProfile: componentId,
                  isDraft: true,
                },
                options: {
                  bottomTabs: { visible: false },
                },
              },
            });
            break;
          case VACATION_MODE:
            Navigation.push(componentId, {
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

    regularSearch() {
      if (this.state.isShrunk) {
        return (
          <SearchResultsScreen
            dropSearchBar={this.dropSearchBar}
            data={this.state.data}
            onRefresh={this.onRefresh}
            triggerPagination={this.triggerPagination}
            refreshing={this.state.refreshing}
            loading={this.state.loading}
            componentId={this.props.componentId}
            searchText={this.state.query}
            isSearchScreen={settings.isSearchScreen}
            paginating={this.state.paginating}
            handleModalFieldPress={this.handleModalFieldPress}
            count={this.state.count}
          />
        );
      }
      return <WrappedComponent ref={this.storeRef} {...this.props} />;
    }

    myListingsSearch() {
      if (this.state.isShrunk) {
        return (
          <MyListingsSearchScreen
            searchText={this.state.query}
            componentId={this.props.componentId}
            id={this.props.id}
            dispatch={this.props.dispatch}
          />
        );
      }
      return <WrappedComponent ref={this.storeRef} {...this.props} />;
    }

    renderView() {
      if (settings.isMyListings) {
        return this.myListingsSearch();
      }
      return this.regularSearch();
    }

    render() {
      const newYValue = DeviceInfo.hasNotch()
        ? -Scaled.screen.height * 0.06
        : -Scaled.screen.height * 0.1;
      const translate = {
        transform: [
          {
            translateY: this.animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [0, newYValue],
              extrapolate: 'clamp',
            }),
          },
        ],
      };

      return (
        <Animated.View style={[translate, styles.container]}>
          <ClearHeader animatedValue={this.animatedValue}>
            <View style={styles.headerWrapper}>
              <Animated.View
                style={[styles.headerTextView, { opacity: this.headerOpacity }]}
              >
                {settings.isMyListings && (
                  <View style={styles.navButtonsContainer}>
                    <TouchableOpacity
                      onPress={this.handleOnPress}
                      hitSlop={{ top: 20, bottom: 20, left: 20, right: 5 }}
                      style={styles.buttonContainer}
                    >
                      <Image
                        source={Images.backArrowIcon}
                        style={styles.buttonImage}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={this.handleRightButtonPress}>
                      <Image
                        source={Images.shareDots}
                        style={styles.buttonImage}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  </View>
                )}
                <Text style={styles.headerText}>{settings.title}</Text>
              </Animated.View>
              <SearchBar
                animatedValue={this.animatedValue}
                animateSearchBar={this.animateSearchBar}
                handleOnChangeText={this.updateQuery}
                searchText={this.state.query}
                clearText={this.clearText}
                dropSearchBar={this.dropSearchBar}
                placeholder={
                  settings.isMyListings
                    ? 'Search all listings'
                    : 'Search for a product'
                }
                searchForProduct={this.triggerSearch}
              />
            </View>
          </ClearHeader>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            {this.renderView()}
          </TouchableWithoutFeedback>
        </Animated.View>
      );
    }
  };
};

SearchScreenHOC.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

export default SearchScreenHOC;
