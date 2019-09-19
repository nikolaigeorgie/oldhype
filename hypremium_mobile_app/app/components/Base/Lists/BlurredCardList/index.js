import React, { PureComponent } from 'react';
import {
  FlatList,
  Animated,
  View,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { Navigation } from 'react-native-navigation';
import PropTypes from 'prop-types';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import BlurredCard from '../../ListItems/BlurredCard/index';
import styles from './styles';
import TwoColumnLoader from '../../../Lottie/Loaders/TwoColumnLoader';
import TwoColumnOffsetLoader from '../../../Lottie/Loaders/TwoColumnOffsetLoader';
import NoContent from '../../Views/NoContent';
import { Images, Scaled, Colors } from '../../../../themes';
import { loaderContainerHeight } from '../../../../themes/Styles';
import DoubleTap from '../../../../lib/utils/DoubleTap';

const ANIMATION_TO_TOP_DELAY = 100;
const SEARCH_SCREEN = 1;

class BlurredCardList extends PureComponent {
  constructor(props) {
    super(props);

    this.renderKeyExtractor = this.renderKeyExtractor.bind(this);
    this.setFlatlistRef = this.setFlatlistRef.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.handleTabSelect = this.handleTabSelect.bind(this);
    if (props.isSearchScreen) {
      this.doubleTap = new DoubleTap();
      Navigation.events().registerBottomTabSelectedListener(
        this.handleTabSelect,
      );
    }
    this.flatlist = { scrollToOffset: () => {} };
  }

  setFlatlistRef(ref) {
    this.flatlist = ref;
  }

  handleTabSelect({ selectedTabIndex }) {
    if (selectedTabIndex === SEARCH_SCREEN) {
      this.doubleTap.registerTap(new Date(), () => {
        if (this.doubleTap.isDoubleTapped() && this.flatlist !== null) {
          this.flatlist.scrollToOffset({ x: 0, y: 0, animated: true });
        }
      });
    }
  }

  scrollToTop() {
    setTimeout(() => {
      this.flatlist.scrollToOffset({ x: 0, y: 0, animated: true });
    }, ANIMATION_TO_TOP_DELAY);
  }

  renderItem({ item, index }) {
    const { loading } = this.props;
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

    return (
      !loading && (
        <BlurredCard
          componentId={this.props.componentId}
          marginTop={
            this.props.cardsIsOffset ? marginTop : Scaled.screen.width * 0.02
          }
          marginLeft={marginLeft}
          marginRight={marginRight}
          marginBottom={marginBottom}
          isSearchScreen={this.props.isSearchScreen}
          // This ternary is for best deals list item support.
          item={item.product ? item.product : item}
        />
      )
    );
  }

  renderLoader() {
    const { loading, cardsIsOffset } = this.props;
    if (loading) {
      return cardsIsOffset ? <TwoColumnOffsetLoader /> : <TwoColumnLoader />;
    }
    return <View />;
  }

  renderKeyExtractor(item, index) {
    const { keyExtractor } = this.props;

    return `${keyExtractor}.${index}`;
  }

  render() {
    const { cardsIsOffset } = this.props;
    return (
      <Animated.View
        style={[
          styles.container,
          {
            top: this.props.topOffset,
            backgroundColor: this.props.backgroundColor,
          },
        ]}
      >
        <FlatList
          contentContainerStyle={{
            marginTop: cardsIsOffset ? 3 : this.props.marginTop,
          }}
          style={styles.flatlist}
          data={this.props.data}
          extraData={this.props}
          keyExtractor={this.renderKeyExtractor}
          ref={this.setFlatlistRef}
          refInner="scroll"
          renderItem={this.renderItem}
          numColumns={2}
          onScroll={this.props.onScroll}
          scrollEnabled={this.props.scrollEnabled}
          contentInset={this.props.contentInset}
          onEndReached={this.props.onEndReached}
          scrollsToTop={false}
          scrollEventThrottle={15}
          refreshControl={
            <RefreshControl
              refreshing={this.props.refreshing}
              onRefresh={this.props.onRefresh}
              tintColor="black"
            />
          }
          ListEmptyComponent={
            <NoContent
              noResultsText={this.props.noResultsText}
              image={Images.failedIcon}
              marginTop={this.props.noContentMarginTop}
              loading={this.props.loading}
            />
          }
          ListFooterComponent={
            <View
              style={[
                styles.loaderContainer,
                {
                  height: loaderContainerHeight(this.props.cardsIsOffset),
                },
              ]}
            >
              <ActivityIndicator
                color={Colors.black}
                animating={this.props.paginating}
              />
            </View>
          }
          ListHeaderComponent={this.renderLoader()}
        />
      </Animated.View>
    );
  }
}

BlurredCardList.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string.isRequired),
    }).isRequired,
  ).isRequired,
  cardsIsOffset: PropTypes.bool.isRequired,
  keyExtractor: PropTypes.string.isRequired,
  refreshing: PropTypes.bool,
  noResultsText: PropTypes.string.isRequired,
  scrollEnabled: PropTypes.bool,
  onScroll: PropTypes.func,
  onEndReached: PropTypes.func,
  marginTop: PropTypes.number,
  onRefresh: PropTypes.func,
  loading: PropTypes.bool,
  contentInset: PropTypes.shape({ bottom: PropTypes.number }),
  topOffset: PropTypes.oneOfType([
    PropTypes.shape({
      value: PropTypes.number,
    }),
    PropTypes.number,
  ]),
  noContentMarginTop: PropTypes.number,
  componentId: PropTypes.string.isRequired,
  paginating: PropTypes.bool,
  isSearchScreen: PropTypes.bool,
  backgroundColor: PropTypes.string,
};

BlurredCardList.defaultProps = {
  isSearchScreen: false,
  scrollEnabled: true,
  onScroll: () => null,
  onEndReached: () => null,
  marginTop: 0,
  onRefresh: () => null,
  loading: false,
  refreshing: false,
  contentInset: {
    bottom:
      ifIphoneX(Scaled.screen.height * 0.05) || Scaled.screen.height * 0.07,
  },
  topOffset: 0,
  noContentMarginTop: 0,
  paginating: false,
  backgroundColor: null,
  isSearchScreen: false,
};

export default BlurredCardList;
