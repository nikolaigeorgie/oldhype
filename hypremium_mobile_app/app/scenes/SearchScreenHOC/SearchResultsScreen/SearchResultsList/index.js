import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
  Animated,
  FlatList,
  View,
  ActivityIndicator,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Navigation } from 'react-native-navigation';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import styles from './styles';
import { Scaled, Colors } from '../../../../themes';
import NoContent from '../../../../components/Base/Views/NoContent';
import Images from '../../../../themes/Images';
import BlurredCard from '../../../../components/Base/ListItems/BlurredCard/index';
import FilterManager from '../../../../components/FilterManager';

const keyExtractor = item => `SearchResult.${item.id}`;

class SearchResultsList extends Component {
  constructor(props) {
    super(props);
    this.renderItem = this.renderItem.bind(this);
    this.animatedValue = new Animated.Value(0);
    this.onScroll = this.onScroll.bind(this);
    this.clampedScrollInit = this.clampedScrollInit.bind(this);
    this.transitionToManualListings = this.transitionToManualListings.bind(
      this,
    );
    this.renderAddCustomItemText = this.renderAddCustomItemText.bind(this);
  }

  onScroll(event) {
    const offset = event.nativeEvent.contentOffset.y;
    const toValue = offset >= Scaled.screen.height * 0.012 ? 1 : 0;
    Animated.spring(this.animatedValue, {
      toValue,
      userNativeDriver: true,
    }).start();
  }

  clampedScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          this.onScroll(event);
        },
      },
    );
  }

  transitionToManualListings() {
    Navigation.push(this.props.componentId, {
      component: {
        name: Routes.NewListingManualScreen,
        options: {
          bottomTabs: { visible: false },
        },
      },
    });
  }

  renderAddCustomItemText() {
    if (this.props.isSearchScreen) return null;
    return (
      <TouchableOpacity
        style={styles.manualProductButton}
        onPress={this.transitionToManualListings}
      >
        <View>
          <Text style={styles.manualListingText}>Don&apos;t See The Item?</Text>
          <Text
            style={[
              styles.manualListingText,
              { textDecorationLine: 'underline' },
            ]}
          >
            Click Here
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  renderItem({ item, index }) {
    const NEGATIVE_TOP_MARGIN_OFFSET = Scaled.screen.width * 0.07;
    const NEGATIVE_BOTTOM_MARGIN_OFFSET = this.props.cardsIsOffset
      ? -Scaled.screen.width * 0.015
      : Scaled.screen.width * 0.05;
    const SPACE_BETWEEN = Scaled.screen.width * 0.045;
    const OUTER_MARGIN = Scaled.screen.width * 0.03;

    const marginTop = index % 2 ? 0 : NEGATIVE_TOP_MARGIN_OFFSET;
    const marginLeft = index % 2 ? SPACE_BETWEEN / 2 : OUTER_MARGIN;
    const marginRight = index % 2 ? OUTER_MARGIN : SPACE_BETWEEN / 2;
    const marginBottom = NEGATIVE_BOTTOM_MARGIN_OFFSET;
    if (this.props.isSearchScreen) {
      return (
        <View style={{ top: Scaled.screen.height * 0.025 }}>
          <BlurredCard
            componentId={this.props.componentId}
            marginTop={this.props.cardsIsOffset === true ? marginTop : 1}
            marginLeft={marginLeft}
            marginRight={marginRight}
            marginBottom={marginBottom}
            item={item}
          />
        </View>
      );
    }

    return (
      <BlurredCard
        componentId={this.props.componentId}
        marginTop={this.props.cardsIsOffset === true ? marginTop : 1}
        marginLeft={marginLeft}
        marginRight={marginRight}
        marginBottom={marginBottom}
        isSellerSearch
        item={item}
      />
    );
  }

  render() {
    const translate = {
      transform: [
        {
          translateY: this.animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -Scaled.screen.height * 0.2],
          }),
        },
      ],
    };



    return (
      <Animated.View style={[styles.wrapper, translate]}>
        <View style={styles.textRow}>
          <View style={styles.countView}>
            <Text style={styles.countHeaderText}>Search Results</Text>
            <Text style={styles.countText}>{this.props.count} Results</Text>
          </View>
          {this.renderAddCustomItemText()}
        </View>
        <FlatList
          columnWrapperStyle={{ justifyContent: 'center' }}
          renderItem={this.renderItem}
          data={this.props.data}
          initialNumToRender={20}
          onScroll={this.clampedScrollInit()}
          contentInsetAdjustmentBehavior="never"
          onEndReachedThreshold={0.5}
          onEndReached={!this.props.paginating && this.props.triggerPagination}
          removeClippedSubviews
          keyExtractor={keyExtractor}
          ListFooterComponent={
            <View style={styles.loaderContainer}>
              <ActivityIndicator
                color={Colors.HDarkGray}
                animating={this.props.paginating}
              />
            </View>
          }
          ListEmptyComponent={
            <NoContent
              noResultsText={
                this.props.searchText === ''
                  ? 'Enter a search term'
                  : `No results for "${this.props.searchText}"`
              }
              image={Images.searchIcon}
              loading={this.props.loading}
              marginTop={Scaled.screen.height / 4}
              isGrey
              isLarge
            />
          }
          numColumns={2}
        />
        <FilterManager/>
      </Animated.View>
    );
  }
}

SearchResultsList.defaultProps = {
  cardsIsOffset: false,
};

SearchResultsList.propTypes = {
  count: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
  searchText: PropTypes.string.isRequired,
  isSearchScreen: PropTypes.bool.isRequired,
  triggerPagination: PropTypes.func.isRequired,
  paginating: PropTypes.bool.isRequired,
  loading: PropTypes.bool.isRequired,
  cardsIsOffset: PropTypes.bool,
  data: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number.isRequired }))
    .isRequired,
};

export default SearchResultsList;
