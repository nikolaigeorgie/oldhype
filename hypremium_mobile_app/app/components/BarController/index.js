import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Animated, View } from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import SelectionHighlighter from '../SelectionHighlighter';
import { animateProductFeed } from '../../redux/Styles/actions';
import MyProductsFeed from '../HomeFeed/MyProductsFeed';
import PopularProductsFeed from '../HomeFeed/PopularProductsFeed';
import RecentProductsFeed from '../HomeFeed/RecentProductsFeed';
import styles from './styles';
import { trackScreenView } from '../../lib/GoogleAnalytics';
import BarButtonView from '../Base/Buttons/BarButton/BarButtonView';
import { Scaled, Colors, Images } from '../../themes';
import CustomNavBar from '../Base/NavBars/CustomNavBar';
import ClearHeader from '../ClearHeader';
import Fade from '../Base/Fade';
import GridButton from '../../navigation/GridButton';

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
      AnimatedRight0: new Animated.Value(0),
      AnimatedRight1: new Animated.Value(-500),
      AnimatedRight2: new Animated.Value(-500),
      popularIsGridView: false,
    };
    this.animatedUnderlineXValue = new Animated.Value(-900);
    const { currentIndex, arrayOfBarItems } = this.props;
    trackScreenView(arrayOfBarItems[currentIndex]);
    this.calculateBarPositions = this.calculateBarPositions.bind(this);
    this.switchViews = this.switchViews.bind(this);
    this.popBack = this.popBack.bind(this);
    this.togglePopularGrid = this.togglePopularGrid.bind(this);
  }

  popBack() {
    Navigation.pop(this.props.componentId);
  }

  async switchViews(barItem) {
    trackScreenView(barItem);
    const index = this.props.arrayOfBarItems.indexOf(barItem);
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
      await this.animateFeed(-500, this.state.previousIndex, 0, index, 500);
      this.props.dispatch(
        animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
      );
    } else if (this.state.previousIndex > index) {
      await this.animateFeed(500, this.state.previousIndex, 0, index, -500);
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

    Animated.spring(this.animatedUnderlineXValue, {
      duration: 500,
      toValue: this.state[`BarItem${currentIndex}`],
    }).start();
    Animated.spring(this.state[`AnimatedRight${previousIndex}`], {
      duration: 500,
      useNativeDriver: true,
      toValue: animatedCurrentViewValue,
    }).start();
    Animated.spring(this.state[`AnimatedRight${currentIndex}`], {
      duration: 500,
      toValue: 0,
      useNativeDriver: true,
    }).start();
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
    return (
      <View style={styles.feedContainer} removeClippedSubViews>
        <Animated.View
          key={0}
          useNativeDriver
          style={[
            styles.animatedItemContainerView,
            {
              transform: [
                { translateX: this.state.AnimatedRight0 },
                { translateY: 0 },
              ],
            },
          ]}
        >
          <MyProductsFeed
            index={0}
            loading={this.props.loading}
            onScroll={this.props.onScroll}
            currentIndex={this.state.currentIndex}
            componentId={this.props.componentId}
          />
        </Animated.View>
        <Animated.View
          key={1}
          useNativeDriver
          style={[
            styles.animatedItemContainerView,
            {
              transform: [
                { translateX: this.state.AnimatedRight1 },
                { translateY: 0 },
              ],
            },
          ]}
        >
          <PopularProductsFeed
            index={1}
            loading={this.props.loading}
            onScroll={this.props.onScroll}
            currentIndex={this.state.currentIndex}
            componentId={this.props.componentId}
            isGridView={this.state.popularIsGridView}
          />
        </Animated.View>
        <Animated.View
          key={2}
          useNativeDriver
          style={[
            styles.animatedItemContainerView,
            {
              transform: [
                { translateX: this.state.AnimatedRight2 },
                { translateY: 0 },
              ],
            },
          ]}
        >
          <RecentProductsFeed
            loading={this.props.loading}
            spinningLoader
            index={2}
            onScroll={this.props.onScroll}
            currentIndex={this.state.currentIndex}
            componentId={this.props.componentId}
          />
        </Animated.View>
      </View>
    );
  }
  renderButtons() {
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

  async togglePopularGrid() {
    this.setState({
      popularIsGridView: !this.state.popularIsGridView,
    });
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
            onPressLeft={this.props.authenticated ? null : this.popBack}
            rightButton={
              <Fade
                visible={this.props.index === 1 && this.props.isDown}
                speed={300}
              >
                <GridButton
                  isGridView={this.state.popularIsGridView}
                  toggleGridView={this.togglePopularGrid}
                />
              </Fade>
            }
          />
          <View style={styles.barButtonsContainer}>
            {this.renderButtons()}
            <SelectionHighlighter
              headerUnderlineTop={Scaled.screen.width * 0.18}
              animatedUnderlineXValue={this.animatedUnderlineXValue}
            />
          </View>
        </ClearHeader>
        {this.renderViews()}
      </Animated.View>
    );
  }
}

BarController.propTypes = {
  arrayOfBarItems: PropTypes.arrayOf(PropTypes.string),
  currentIndex: PropTypes.number,
  authenticated: PropTypes.bool,
  loading: PropTypes.bool,
  onScroll: PropTypes.func,
  dispatch: PropTypes.func,
  renderNavRightButton: PropTypes.func,
  navBarTop: PropTypes.shape({
    value: PropTypes.number,
  }).isRequired,
  componentId: PropTypes.string.isRequired,
  isDown: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
};

BarController.defaultProps = {
  arrayOfBarItems: ['Shop All', 'Popular', 'Releases'],
  renderNavRightButton: () => null,
  loading: false,
  onScroll: () => null,
  dispatch: () => null,
  authenticated: false,
  currentIndex: 0,
};

const mapStateToProps = state => ({
  authenticated: state.core.authenticated,
  isDown: state.styles.isDown,
});

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BarController);
