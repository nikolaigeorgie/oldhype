import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { View, LayoutAnimation, Animated, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { ifIphoneX } from 'react-native-iphone-x-helper/index';
import { Images, Scaled } from '../../../themes';
import SettingsCustomNavBar from '../../../components/Base/NavBars/SettingsCustomNavBar';
import SettingsModalButton from '../../../components/Base/Buttons/SettingsModalButton';
import { createFavoritedProductsPaginator } from '../../../redux/Inventory/Products/actions';
import AnimatedGridList from '../../../components/Base/Lists/AnimatedGridList';
import { springAnimation } from '../../../lib/utils/AnimationUtils';
import ClearHeader from '../../../components/ClearHeader';
import AnimatedFavoritedProduct from '../../ProfileScreen/ProfileFavoritesScreen/AnimatedFavoritedProduct';
import styles from './styles';
import { trackScreenView } from '../../../lib/GoogleAnalytics';
import SpinningCircleLoader from '../../../components/Lottie/SpinningCircleLoader';
import NoFavorites from './NoFavorites';
import OrdersLoaders from '../../../components/Lottie/Loaders/OrdersLoaders';
import TwoColumnLoader from '../../../components/Lottie/Loaders/TwoColumnLoader';

const HEADER_TOP_MIN = Scaled.navBarOffset;
const HEADER_TOP_MAX = -100;

const MIN_TOP = 0;
const MAX_TOP =
  ifIphoneX(Scaled.screen.width * 0.3) || Scaled.screen.width * 0.23;
const GRID_MAX_TOP =
  ifIphoneX(Scaled.screen.width * 0.4) || Scaled.screen.width * 0.33;

const WIDE_LOADER_MARGIN_TOP =
  ifIphoneX(Scaled.screen.width * 0.11) || Scaled.screen.width * 0.14;

const MIN_SCROLLED_DISTANCE = 100;
const CALLBACK_FOR_NAVIGATION = 500;

class ProfileFavoritesScreen extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isGridView: false,
      paginator: createFavoritedProductsPaginator(),
      isMounted: false,
      loading: false,
      isDown: true,
      refreshing: false,
    };
    this.searchScrollOffset = new Animated.Value(HEADER_TOP_MIN);
    this.fetchingMoreData = false;
    this.scrollAnim = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);
    this.toggleGridView = this.toggleGridView.bind(this);
    this.onRefresh = this.onRefresh.bind(this);
    this.renderItem = this.renderItem.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.clampScrollInit = this.clampScrollInit.bind(this);
    this.fetchData = this.fetchData.bind(this);
    this.navigationBackToHome = this.navigationBackToHome.bind(this);
  }

  componentDidMount() {
    setTimeout(this.fetchData, CALLBACK_FOR_NAVIGATION);
  }

  async fetchData() {
    trackScreenView('ProfileFavoritesScreen');
    this.fetchFavorites();
  }

  componentWillUpdate() {
    if (this.state.isMounted) {
      LayoutAnimation.configureNext(springAnimation);
    }
  }

  componentWillUnmount() {
    LayoutAnimation.configureNext(null);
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

    const windowHeight = Dimensions.get('window').height;
    const { height } = event.nativeEvent.contentSize;
    if (windowHeight + offset >= height) {
      if (!this.state.loading) {
        this.paginateFavorites();
      }
    }
  }

  async onRefresh() {
    if (this.state.refreshing) return;
    this.setState({ refreshing: true });
    await this.fetchFavorites();
    this.setState({ refreshing: false });
  }

  clampScrollInit() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          this.onScroll(event);
        },
      },
    );
  }

  async fetchFavorites() {
    if (this.props.favorited.length > 0 && !this.state.isMounted) {
      this.setState({ isMounted: true, loading: false });
      return;
    }
    this.setState({ isMounted: true, loading: true });
    const { paginator } = this.state;
    const { dispatch, favoriteIds } = this.props;
    try {
      const favoritePath = favoriteIds.join('+');
      await dispatch(paginator.reset({ ids: favoritePath }));
    } catch (err) {
      // TODO show user proper response for failed requests if necessary
      // dispatch(reportError(err));
    }
    this.setState({ loading: false });
  }

  animateFeed(searchScrollOffset) {
    Animated.timing(this.searchScrollOffset, {
      toValue: searchScrollOffset,
    }).start();
  }

  async paginateFavorites() {
    const { paginator } = this.state;
    const { dispatch, favoriteIds, favorited } = this.props;
    if (favorited.length < 20) return;

    if (this.fetchingMoreData) return;
    this.fetchingMoreData = true;
    try {
      const favoritePath = favoriteIds.join('+');
      await dispatch(
        paginator.appendNextPage(favorited, { ids: favoritePath }),
      );
      this.fetchingMoreData = false;
    } catch (err) {
      // TODO show user proper response for failed requests if necessary
      // await dispatch(reportError(err.message));
    }
  }

  toggleGridView() {
    this.setState({ isGridView: !this.state.isGridView });
  }

  renderGridButton() {
    if (this.props.favorited.length > 0) {
      return this.state.isGridView ? Images.gridSingle : Images.gridCascade;
    }
    return null;
  }

  renderAddItemsTop() {
    const { favorited } = this.props;
    if (favorited.length < 2) {
      return 200;
    }
    return 0;
  }

  navigationBackToHome() {
    NavigationActions.jump('storeScreen');
    NavigationActions.replace('tabbar');
  }

  renderItem(data) {
    if (this.props.favoriteIds.length === 0) return;
    return data.map(item => (
      <AnimatedFavoritedProduct
        key={`AnimatingFavoriteCardIndex${item.id}`}
        product={item}
        isGridView={this.state.isGridView}
      />
    ));
  }

  renderList(listTop) {
    const { favorited, favoriteIds } = this.props;
    if (this.state.isMounted) {
      return (
        <Animated.View style={{ top: listTop, flex: 1 }}>
          <AnimatedGridList
            contentInset={{ bottom: Scaled.screen.width * 0.3 }}
            data={favorited}
            dataLength={favoriteIds.length}
            isGridView={this.state.isGridView}
            centerContent
            onScroll={this.clampScrollInit()}
            isFavoritesPage
            refreshing={this.state.refreshing}
            marginTop={this.state.isGridView ? 0 : Scaled.screen.width * 0.024}
            onRefresh={this.onRefresh}
            loading={this.state.loading}
            isMounted={this.state.isMounted}
            emptyContainer={<NoFavorites />}
            renderItem={this.renderItem}
            loader={
              this.state.isGridView ? (
                <TwoColumnLoader />
              ) : (
                <OrdersLoaders marginTop={WIDE_LOADER_MARGIN_TOP} />
              )
            }
          >
            {this.props.favoriteIds.length > 0 && (
              <SettingsModalButton
                style={[
                  styles.addItemsButton,
                  { top: this.renderAddItemsTop() },
                ]}
                textStyle={styles.addItemsButtonText}
                buttonText="Add Items"
                onPress={this.navigationBackToHome}
              />
            )}
          </AnimatedGridList>
        </Animated.View>
      );
    }

    return (
      <View style={styles.loaderContainer}>
        <SpinningCircleLoader isDark />
      </View>
    );
  }

  render() {
    const TOP = this.state.isGridView ? GRID_MAX_TOP : MAX_TOP;

    const listTop = this.scrollY.interpolate({
      inputRange: [MIN_TOP, MIN_SCROLLED_DISTANCE],
      outputRange: [TOP, MIN_TOP],
      extrapolate: 'clamp',
    });

    return (
      <View style={styles.mainContainer}>
        <ClearHeader topOffset={this.searchScrollOffset}>
          <SettingsCustomNavBar
            title="Favorites"
            isWhite={false}
            leftImage={Images.backArrowIcon}
            rightImage={this.renderGridButton()}
            top={0}
            onPressLeft={NavigationActions.pop}
            onPressRight={this.toggleGridView}
          />
        </ClearHeader>

        {this.renderList(listTop)}
      </View>
    );
  }
}

ProfileFavoritesScreen.propTypes = {
  favoriteIds: PropTypes.arrayOf(PropTypes.number.isRequired).isRequired,
  favorited: PropTypes.arrayOf(
    PropTypes.shape({
      photos: PropTypes.arrayOf(PropTypes.string).isRequired,
    }),
  ),
};

ProfileFavoritesScreen.defaultProps = {
  favorited: [],
};

const mapStateToProps = state => ({
  favoriteIds: state.user.data.favoriteIds,
  favorited: state.inventory.products.favorited.data,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ProfileFavoritesScreen);
