import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { FlatList, Text, Animated, Keyboard } from 'react-native';
import Fuse from 'fuse.js';
import InventoryService from 'hypremium-sdk/services/inventory';
import {
  ALL_LISTINGS_STATES,
  LIVE_STATES,
} from '../../../lib/utils/ListingUtils';
import NoContent from '../../../components/Base/Views/NoContent';
import Images from '../../../themes/Images';
import Scaled from '../../../themes/Scaled';
import ListingsCard from '../../../components/Base/ListItems/ListingsCard';
import ListingsActiveCard from '../../../components/Base/ListItems/ListingsActiveCard';
import styles from './styles';

class MyListingsSearchScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      allListings: [],
    };

    this.fetchAllListings = this.fetchAllListings.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.scrollY = new Animated.Value(0);
    this.bottomPadding = new Animated.Value(0);

    this.options = {
      caseSensitive: false,
      shouldSort: true,
      threshold: 0.3,
      tokenize: true,
      location: 0,
      distance: 1000,
      maxPatternLength: 1000,
      minMatchCharLength: 1,
      keys: ['product.name'],
    };
  }

  async componentDidMount() {
    this.keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      this.keyboardWillShow.bind(this),
    );
    this.keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      this.keyboardWillHide.bind(this),
    );
    await this.fetchAllListings();
  }

  componentWillUnmount() {
    this.keyboardWillShowListener.remove();
    this.keyboardWillHideListener.remove();
  }

  keyboardWillShow() {
    Animated.spring(this.bottomPadding, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }

  keyboardWillHide() {
    Animated.spring(this.bottomPadding, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }

  async fetchAllListings() {
    const params = {
      id: this.props.id,
      q: this.props.searchText,
      sort_string: 'name',
      states: ALL_LISTINGS_STATES,
      sort_order: 'asc',
      limit: '100000',
      offset: 0,
    };

    try {
      await this.setState({ loading: true });
      const data = await this.props.dispatch(
        InventoryService.listings.getByStateAndSort(params),
      );
      await this.setState({ loading: false });
      this.setState({
        allListings: data.results,
        priceInfo: data.price_info,
      });
    } catch (err) {
      await this.setState({ loading: false });
    }
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      { useNativeDriver: true },
    );
  }

  renderItem(item) {
    if (LIVE_STATES.includes(item.item.state)) {
      const productId = item.item.product.id;
      const listingSize = item.item.size;
      const {
        lowest_listing: lowestListing,
        highest_offer: highestOffer,
      } = this.state.priceInfo[productId][listingSize];
      return (
        <ListingsActiveCard
          data={item.item}
          componentId={this.props.componentId}
          lowestListing={lowestListing}
          highestOffer={highestOffer}
        />
      );
    }
    return (
      <ListingsCard data={item.item} componentId={this.props.componentId} />
    );
  }

  render() {
    const { allListings } = this.state;
    const fuse = new Fuse(allListings, this.options);
    const SHOW_ALL = ' ';
    const query =
      this.props.searchText === '' ? SHOW_ALL : this.props.searchText.trim();
    const result = fuse.search(query.substring(0, 32));
    const numberOfResults = result.length;
    const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

    const position = {
      transform: [
        {
          translateY: this.scrollY.interpolate({
            inputRange: [0, Scaled.settingsNavBarHeight.height],
            outputRange: [0, -Scaled.settingsNavBarHeight.height * 0.2],
            extrapolate: 'clamp',
          }),
        },
      ],
    };

    const flatListPosition = {
      transform: [
        {
          translateY: this.bottomPadding.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -Scaled.settingsNavBarHeight.height / 2],
            extrapolate: 'clamp',
          }),
        },
      ],
    };

    const opacity = {
      opacity: this.scrollY.interpolate({
        inputRange: [0, Scaled.settingsNavBarHeight.height / 4],
        outputRange: [1, 0],
      }),
    };

    return (
      <Animated.View style={[styles.container, position]}>
        <Animated.View style={flatListPosition}>
          <Animated.View style={[styles.countView, opacity]}>
            <Text style={styles.countHeaderText}>Search Results</Text>
            <Text style={styles.countText}>
              {numberOfResults} listing
              {numberOfResults === 1 ? '' : 's'}
            </Text>
          </Animated.View>
          <AnimatedFlatList
            contentContainerStyle={styles.flatListContainer}
            data={result}
            keyExtractor={item => `liveListings.${item.id}`}
            onScroll={this.clampedScrollInit()}
            renderItem={this.renderItem}
            onEndReached={() => {}}
            ListEmptyComponent={
              <NoContent
                noResultsText="Nothing to see here"
                image={Images.noOrdersIcon}
                marginTop={Scaled.screen.width * 0.19}
                isLarge
                loading={this.state.loading}
              />
            }
          />
        </Animated.View>
      </Animated.View>
    );
  }
}

MyListingsSearchScreen.propTypes = {
  id: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  searchText: PropTypes.string.isRequired,
};

export default MyListingsSearchScreen;
