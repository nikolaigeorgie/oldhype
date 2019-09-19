import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Animated, View } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import SelectionHighlighter from '../SelectionHighlighter';
import {
  animateProductFeed,
  setCurrentStoreTab,
} from '../../redux/Styles/actions';
import MyProductsFeed from '../HomeFeed/MyProductsFeed';
import PopularProductsFeed from '../HomeFeed/PopularProductsFeed';
import RecentProductsFeed from '../HomeFeed/RecentProductsFeed';
import MasterProductFeed from '../HomeFeed/MasterProductFeed';
import styles from './styles';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import BarButtonView from '../Base/Buttons/BarButton/BarButtonView';
import { Scaled, Colors, Images } from '../../themes';
import CustomNavBar from '../Base/NavBars/CustomNavBar';
import ClearHeader from '../ClearHeader';
import { refreshProducts } from '../../redux/store/bulk-loaders';
import SpinningCircleLoader from '../Lottie/SpinningCircleLoader';

const TAB_BAR_BOTTOM_MIN = 0;
const NAV_BAR_TOP_MIN = Scaled.navBarOffset;

class BarController extends Component {
  constructor(props) {
    super(props);
    this.state = {
      previousIndex: this.props.currentIndex,
      currentIndex: this.props.currentIndex,
      BarAnimatedFontWeight0: '900',
      BarAnimatedFontColor0: Colors.black,
      BarAnimatedFontColor1: Colors.HLighterGray,
      BarAnimatedFontColor2: Colors.HLighterGray,
      animatedUnderlineXValue: new Animated.Value(-900),
      AnimatedRight0: new Animated.Value(0),
      AnimatedRight1: new Animated.Value(-500),
      AnimatedRight2: new Animated.Value(-500),
      loading: true,
    };
    this.opacity = new Animated.Value(0);
    const { currentIndex, arrayOfBarItems } = this.props;
    trackScreenView(arrayOfBarItems[currentIndex]);
    this.calculateBarPositions = this.calculateBarPositions.bind(this);
    this.switchViews = this.switchViews.bind(this);
  }

  componentDidMount() {
    this.setupProducts();
  }

  async setupProducts() {
    await this.props.dispatch(refreshProducts());
    await this.setState({ loading: false });
    Animated.timing(this.opacity, {
      toValue: 1,
    }).start();
  }

  async switchViews(barItem) {
    trackScreenView(barItem);
    const index = this.props.arrayOfBarItems.indexOf(barItem);
    this.props.setCurrentTab(index);
    if (
      this.state[`BarAnimatedFontWeight${this.state.previousIndex}`] !==
      this.state[`BarAnimatedFontWeight${index}`]
    ) {
      this.setState({
        [`BarAnimatedFontWeight${index}`]: '900',
        [`BarAnimatedFontWeight${this.state.previousIndex}`]: '500',

        [`BarAnimatedFontColor${index}`]: Colors.black,
        [`BarAnimatedFontColor${
          this.state.previousIndex
        }`]: Colors.HLighterGray,
      });
    }
    const isDown = true;

    if (this.state.previousIndex < index) {
      await this.animateFeed(500, this.state.previousIndex, 0, index, -500);
      this.props.dispatch(
        animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
      );
    } else if (this.state.previousIndex > index) {
      await this.animateFeed(-500, this.state.previousIndex, 0, index, 500);
      this.props.dispatch(
        animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
      );
    }
    this.props.renderNavRightButton(index);
  }

  async animateFeed(
    animatedCurrentViewValue,
    previousIndex,
    secondAnimatedValue,
    currentIndex,
    newViewOffset,
  ) {
    this.state[`AnimatedRight${currentIndex}`].setValue(newViewOffset);

    Animated.parallel([
      Animated.spring(this.state.animatedUnderlineXValue, {
        duration: 500,
        toValue: this.state[`BarItem${currentIndex}`],
      }),
      Animated.spring(this.state[`AnimatedRight${previousIndex}`], {
        duration: 500,
        toValue: animatedCurrentViewValue,
      }),

      Animated.spring(this.state[`AnimatedRight${currentIndex}`], {
        duration: 500,
        toValue: 0,
      }),
    ]).start();
    return this.setState({ previousIndex: currentIndex, currentIndex });
  }

  calculateBarPositions() {
    this.props.arrayOfBarItems.map(barItem => {
      const index = this.props.arrayOfBarItems.indexOf(barItem);
      return this.refs[`BarItem${index}`].measure((x, y, width) => {
        const barItemSelection = (width - Scaled.screen.width * 0.04) / 2 + x;
        this.setState({ [`BarItem${index}`]: barItemSelection });
        if (this.state.previousIndex === index) {
          this.animatedUnderlineXValue = new Animated.Value(
            this.state[`BarItem${index}`],
          );
          return;
        }
        return null;
      });
    });
  }

  renderViews() {
    if (this.props.authenticated) {
      return (
        <Animated.View
          style={[{ opacity: this.opacity }, styles.feedContainer]}
          removeClippedSubViews
        >
          <Animated.View
            key={0}
            style={[
              styles.animatedItemContainerView,
              { right: this.state.AnimatedRight0 },
            ]}
          >
            <MyProductsFeed
              index={0}
              loading={this.props.loading}
              onScroll={this.props.onScroll}
              fetchMainProducts={this.props.fetchMainProducts}
              applyFilter={this.props.applyFilter}
              currentIndex={this.state.currentIndex}
              onRefresh={this.props.onRefresh}
              refreshing={this.props.refreshing}
            />
          </Animated.View>
          <Animated.View
            key={1}
            style={[
              styles.animatedItemContainerView,
              { right: this.state.AnimatedRight1 },
            ]}
          >
            <PopularProductsFeed
              index={1}
              loading={this.props.loading}
              onScroll={this.props.onScroll}
              refreshData={this.props.refreshData}
              currentIndex={this.state.currentIndex}
              onRefresh={this.props.onRefresh}
              refreshing={this.props.refreshing}
            />
          </Animated.View>
          <Animated.View
            key={2}
            style={[
              styles.animatedItemContainerView,
              { right: this.state.AnimatedRight2 },
            ]}
          >
            <RecentProductsFeed
              loading={this.props.loading}
              index={2}
              refreshData={this.props.refreshData}
              onScroll={this.props.onScroll}
              currentIndex={this.state.currentIndex}
              onRefresh={this.props.onRefresh}
              refreshing={this.props.refreshing}
            />
          </Animated.View>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.feedContainer]}>
        <Animated.View
          key={0}
          style={[
            styles.animatedItemContainerView,
            { right: this.state.AnimatedRight0 },
          ]}
        >
          <MasterProductFeed
            loading={this.props.loading}
            onRefresh={this.props.refreshData}
            onScroll={this.props.onScroll}
          />
        </Animated.View>
      </Animated.View>
    );
  }

  renderButtons() {
    if (this.props.authenticated) {
      return this.props.arrayOfBarItems.map(barItem => {
        const index = this.props.arrayOfBarItems.indexOf(barItem);

        return (
          <View
            style={styles.buttonsContainer}
            key={`BarItem${index}`}
            ref={`BarItem${index}`}
            onLayout={this.calculateBarPositions}
          >
            <BarButtonView
              onPress={this.switchViews}
              text={barItem}
              color={this.state[`BarAnimatedFontColor${index}`]}
              fontWeight={this.state[`BarAnimatedFontWeight${index}`]}
            />
          </View>
        );
      });
    }
    return <View />;
  }

  renderLoader() {
    if (this.state.loading) {
      return <SpinningCircleLoader isDark isFullScreen />;
    }
    return <View />;
  }

  render() {
    return (
      <Animated.View style={[styles.barController]}>
        <ClearHeader topOffset={this.props.navBarTop} shadowVisible>
          <CustomNavBar
            title="Hypremium."
            isHeaderLogo
            top={0}
            leftImage={this.props.authenticated ? null : Images.backArrowIcon}
            onPressLeft={
              this.props.authenticated ? null : NavigationActions.pop
            }
            rightButton={this.props.fadeBarButton}
          />
          <View style={styles.barButtonsContainer}>
            {this.renderButtons()}
            <SelectionHighlighter
              headerUnderlineTop={Scaled.screen.width * 0.18}
              animatedUnderlineXValue={this.state.animatedUnderlineXValue}
            />
          </View>
        </ClearHeader>
        {this.renderLoader()}
        {this.renderViews()}
      </Animated.View>
    );
  }
}

BarController.propTypes = {
  arrayOfBarItems: PropTypes.arrayOf(PropTypes.string),
  currentIndex: PropTypes.number,
  authenticated: PropTypes.bool,
  setCurrentTab: PropTypes.func,
  loading: PropTypes.bool,
  refreshData: PropTypes.func,
  onScroll: PropTypes.func,
  dispatch: PropTypes.func,
  fetchMainProducts: PropTypes.func,
  renderNavRightButton: PropTypes.func,
  applyFilter: PropTypes.func,
  onRefresh: PropTypes.func,
  refreshing: PropTypes.bool,
  fadeBarButton: PropTypes.element.isRequired,
};

BarController.defaultProps = {
  arrayOfBarItems: ['Shop All', 'Popular', 'Releases'],
  setCurrentTab: () => null,
  renderNavRightButton: () => null,
  loading: false,
  refreshData: () => null,
  fetchMainProducts: () => null,
  onScroll: () => null,
  dispatch: () => null,
  applyFilter: () => null,
  authenticated: false,
  currentIndex: 0,
  refreshing: false,
  onRefresh: () => null,
};

const mapStateToProps = state => ({
  shopAllTabGrid: state.styles.gridButtonData.shopAllTabGrid,
  popularTabGrid: state.styles.gridButtonData.popularTabGrid,
  recentTabGrid: state.styles.gridButtonData.recentTabGrid,
  authenticated: state.core.authenticated,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
  setCurrentTab: index => {
    const tabs = ['shopAll', 'popular', 'recent'];
    dispatch(setCurrentStoreTab(tabs[index]));
  },
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BarController);
