import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Animated, View } from 'react-native';
import { connect } from 'react-redux';
import { ifIphoneX } from 'react-native-iphone-x-helper';
import * as Animatable from 'react-native-animatable';
import BarController from '../../components/BarController';
import { Scaled } from '../../themes';
import { animateProductFeed } from '../../redux/Styles/actions';
import noInternetHoc from '../../components/NoInternetHOC';
import styles from './styles';

const TAB_BAR_BOTTOM_MIN = 0;
const TAB_BAR_BOTTOM_MAX = -130;

const NAV_BAR_TOP_MIN = Scaled.navBarOffset;
const NAV_BAR_TOP_MAX =
  ifIphoneX(-Scaled.screen.height * 0.03) || -Scaled.screen.width * 0.1;

class StoreScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      index: 0,
      navBarTop: new Animated.Value(NAV_BAR_TOP_MIN),
    };
    this.scrollAnim = new Animated.Value(0);
    this.onScroll = this.onScroll.bind(this);
    this.renderNavRightButton = this.renderNavRightButton.bind(this);
    this.renderBarControllerRef = this.renderBarControllerRef.bind(this);
  }

  async componentDidMount() {
    this.barController.fadeInUp();
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.navBarTop !== prevState.navBarTop) {
      Animated.timing(prevState.navBarTop, {
        toValue: nextProps.navBarTop,
      }).start();
    }
    return null;
  }

  onScroll(e) {
    if (this.state.loading) return;
    const offset = e.nativeEvent.contentOffset.y;
    const diff = offset - this.scrollAnim;
    const { dispatch } = this.props;

    if (diff > 0 && Math.abs(diff) > 0) {
      if (this.props.isDown === true) {
        if (offset < 30) {
          return;
        }
        const isDown = false;
        dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MAX, NAV_BAR_TOP_MAX, isDown),
        );
      }
    } else if (Math.abs(diff) > 0) {
      if (this.props.isDown === false) {
        const isDown = true;
        dispatch(
          animateProductFeed(TAB_BAR_BOTTOM_MIN, NAV_BAR_TOP_MIN, isDown),
        );
      }
    }

    this.scrollAnim = offset;
  }

  renderNavRightButton(index) {
    this.setState({ index });
  }

  renderBarControllerRef(ref) {
    this.barController = ref;
  }

  renderFeedBar() {
    return (
      <Animatable.View
        ref={this.renderBarControllerRef}
        style={styles.barControllerContainer}
        useNativeDriver
        removeClippedSubViews
      >
        <BarController
          componentId={this.props.componentId}
          currentIndex={this.state.index}
          arrayOfBarItems={['Browse', 'Popular', 'Releases']}
          loading={this.state.loading}
          renderNavRightButton={this.renderNavRightButton}
          onScroll={this.onScroll}
          navBarTop={this.state.navBarTop}
          index={this.state.index}
        />
      </Animatable.View>
    );
  }

  render() {
    return <View style={styles.feedContainer}>{this.renderFeedBar()}</View>;
  }
}

StoreScreen.propTypes = {
  dispatch: PropTypes.func.isRequired,
  isDown: PropTypes.bool.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapStateToProps = state => ({
  isConnected: state.network.isConnected,
  isDown: state.styles.isDown,
  navBarTop: state.styles.navBarTop,
});

const NoInternetStoreComponent = noInternetHoc(StoreScreen);

export default connect(
  mapStateToProps,
  null,
)(NoInternetStoreComponent);
