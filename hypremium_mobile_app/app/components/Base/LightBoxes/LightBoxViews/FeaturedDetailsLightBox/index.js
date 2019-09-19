import React, { Component } from 'react';
import {
  LayoutAnimation,
  Animated,
  ScrollView,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import { connect } from 'react-redux';
import FastImage from 'react-native-fast-image';
import { lightSpringAnimation } from '../../../../../lib/utils/AnimationUtils';
import styles from '../BlurredProductDetailsLightBox/styles';
import FeaturedListItem from '../../../ListItems/FeaturedListItem';
import FeaturedContent from './Views/FeaturedContent';
import { indexProductsByIds } from '../../../../../redux/Inventory/Products/actions';
import { Images, Colors, Scaled } from '../../../../../themes';
import { triggerHapticFeedback } from '../../../../../lib/utils/DeviceUtils';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const RESET_VIEW_ANIMATION = 150;
const POP_AFTER_CLOSE_ANIMATION = 450;

class FeaturedDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      width: this.props.width,
      height: this.props.height,
      imageHeight: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      backgroundOpacity: 0,
      scrollEnabled: true,
      featuredContentVisible: false,
      highResImageIsLoaded: false,
      animating: false,
      products: [],
    };
    this.opened = false;
    this.animatableOpacity = new Animated.Value(0);
    this.scrollY = new Animated.Value(0);
    this.currentOffset = 0;
    this.imageLoading = this.imageLoading.bind(this);
    this.imageLoadingComplete = this.imageLoadingComplete.bind(this);
    this.animateLightboxToClose = this.animateLightboxToClose.bind(this);
    this.onScrollBeginDrag = this.onScrollBeginDrag.bind(this);
    FastImage.preload(
      [{ uri: this.props.item.background_image_original }],
      this.imageLoading,
      this.imageLoadingComplete,
    );
    Navigation.events().bindComponent(this);
  }

  async componentDidMount() {
    const { dispatch, item } = this.props;
    const ids = item.product_ids.join('+');
    try {
      const data = await dispatch(indexProductsByIds(ids));
      this.setState({ products: data });
    } catch (err) {
      console.log(err);
    }
  }

  componentWillUpdate() {
    LayoutAnimation.configureNext(lightSpringAnimation);
  }

  componentDidAppear() {
    this.animateToFullView();
  }

  imageLoading() {
    // TODO show indicator maybe for loading
  }

  imageLoadingComplete() {
    this.setState({ highResImageIsLoaded: true });
  }

  animateToFullView() {
    this.opened = true;
    this.setState({
      height: SCREEN_HEIGHT,
      imageHeight: SCREEN_HEIGHT * 0.7,
      width: SCREEN_WIDTH,
      position: { x: 0, y: 0 },
      backgroundOpacity: 1,
      featuredContentVisible: true,
    });

    setTimeout(() => {
      Animated.timing(this.animatableOpacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }, RESET_VIEW_ANIMATION);
  }

  async animateLightboxToClose() {
    if (this.opened) {
      this.opened = false;
      Animated.timing(this.animatableOpacity, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
      this.setState({
        height: this.props.height,
        backgroundOpacity: 0,
        width: this.props.width,
        scrollEnabled: false,
        imageHeight: this.props.height,
        position: { x: this.props.x, y: this.props.y },
      });

      setTimeout(() => {
        Navigation.dismissOverlay(this.props.componentId);
        Navigation.setDefaultOptions({
          topBar: {
            visible: false,
          },
          layout: {
            backgroundColor: Colors.white,
          },
        });
      }, POP_AFTER_CLOSE_ANIMATION);
    }
  }

  onScrollBeginDrag(event) {
    this.currentOffset = event.nativeEvent.contentOffset.y;
  }

  onScroll() {
    return Animated.event(
      [{ nativeEvent: { contentOffset: { y: this.scrollY } } }],
      {
        listener: event => {
          if (this.currentOffset !== 0) return;

          if (event.nativeEvent.contentOffset.y < -100) {
            if (this.state.animating === true) return;
            triggerHapticFeedback();
            this.animateLightboxToClose();
          }
        },
      },
    );
  }

  render() {
    return (
      <View style={styles.absoluteBackgroundContainer}>
        <View
          style={[
            styles.container,
            {
              height: this.state.height,
              width: this.state.width,
              top: this.state.position.y,
              left: this.state.position.x,
              backgroundColor: `rgba(255, 255, 255, ${
                this.state.backgroundOpacity
              })`,
            },
          ]}
        >
          <ScrollView
            scrollEventThrottle={16}
            contentInsetAdjustmentBehavior="never"
            style={{ flex: 1 }}
            onScrollBeginDrag={this.onScrollBeginDrag}
            onScroll={this.onScroll()}
            automaticallyAdjustContentInsets={false}
            showsVerticalScrollIndicator={false}
            scrollEnabled={this.state.scrollEnabled}
          >
            <View style={{ flex: 1 }}>
              <View style={styles.topBarContainer}>
                {this.opened && (
                  <TouchableOpacity onPress={this.animateLightboxToClose}>
                    <Image
                      source={Images.circleClose}
                      style={styles.closeImage}
                    />
                  </TouchableOpacity>
                )}
              </View>
              <View style={{ flex: 8 }}>
                <Animated.View
                  style={{
                    opacity: this.animatableOpacity,
                  }}
                >
                  {this.state.featuredContentVisible && (
                    <FeaturedContent
                      products={this.state.products}
                      componentId={this.props.componentId}
                      content={this.props.item}
                    />
                  )}
                </Animated.View>
              </View>
            </View>
            <View style={styles.imageContainer}>
              <FeaturedListItem
                item={this.props.item}
                highResImageIsLoaded={this.state.highResImageIsLoaded}
                width={this.state.width}
                height={this.state.imageHeight}
                isDisabled
              />
            </View>
          </ScrollView>
        </View>
      </View>
    );
  }
}

FeaturedDetailsLightBox.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string),
    title: PropTypes.string.isRequired,
    product_ids: PropTypes.arrayOf(PropTypes.number),
  }).isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(FeaturedDetailsLightBox);
