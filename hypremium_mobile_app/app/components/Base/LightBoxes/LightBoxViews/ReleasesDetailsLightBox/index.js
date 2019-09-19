import React, { Component } from 'react';
import {
  Animated,
  LayoutAnimation,
  ScrollView,
  Text,
  View,
} from 'react-native';
import PropTypes from 'prop-types';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import { Navigation } from 'react-native-navigation';
import FastImage from 'react-native-fast-image';
import * as Animatable from 'react-native-animatable';
import { Scaled } from '../../../../../themes';
import {
  lightSpringAnimation,
  springAnimation,
} from '../../../../../lib/utils/AnimationUtils';
import styles from './styles';
import ProductViewHeader from '../BlurredProductDetailsLightBox/ProductDetails/TopToolBar/ProductViewHeader';
import ReleasesListItem from '../../../ListItems/ReleasesListItem';
import ReleaseDetails from '../../../Views/ReleaseDetails';
import ShareButton from '../../../../../components/Base/Buttons/ShareButton';
import Colors from '../../../../../themes/Colors';
import { triggerHapticFeedback } from '../../../../../lib/utils/DeviceUtils';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const RESET_VIEW_ANIMATION = 250;
const POP_AFTER_CLOSE_ANIMATION = 450;

const renderDateInHeader = date => (
  <Text style={styles.navBarTitle}>{moment(date).format('MM/DD/YYYY')}</Text>
);

class ReleasesDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      opacity: 0,
      width: this.props.width,
      height: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      backgroundColor: 'rgba(0, 0, 0, 0)',
      animatableOpacity: 0,
      scrollEnabled: true,
      highResImageIsLoaded: false,
      featuredHeaderOpacity: new Animated.Value(0),
      opened: false,
    };
    this.scrollY = new Animated.Value(0);
    this.currentOffset = 0;
    this.imageLoading = this.imageLoading.bind(this);
    this.imageLoadingComplete = this.imageLoadingComplete.bind(this);
    this.animateLightboxToClose = this.animateLightboxToClose.bind(this);
    this.registerFeaturedRef = this.registerFeaturedRef.bind(this);

    this.onScrollBeginDrag = this.onScrollBeginDrag.bind(this);

    FastImage.preload(
      [{ uri: this.props.item.images[0] }],
      this.imageLoading,
      this.imageLoadingComplete,
    );
    Navigation.events().bindComponent(this);
  }

  componentWillUpdate() {
    if (this.state.opened) {
      LayoutAnimation.configureNext(springAnimation);
    } else {
      LayoutAnimation.configureNext(lightSpringAnimation);
    }
  }

  imageLoading() {
    // TODO show indicator maybe for loading
  }

  imageLoadingComplete() {
    this.setState({ highResImageIsLoaded: true });
  }

  componentDidAppear() {
    this.animateToFullView();
  }

  animateToFullView() {
    this.setState({
      opened: true,
      height: SCREEN_HEIGHT,
      width: SCREEN_WIDTH,
      position: { x: 0, y: 0 },
    });

    setTimeout(() => {
      Animated.timing(this.state.featuredHeaderOpacity, {
        toValue: 1,
      }).start();
      this.featuredDetails.fadeInUp();

      this.setState({ opacity: 1, backgroundColor: 'rgba(0, 0, 0, 1)' });
    }, RESET_VIEW_ANIMATION);
  }

  async animateLightboxToClose() {
    if (this.state.opened) {
      Animated.timing(this.state.featuredHeaderOpacity, {
        toValue: 0,
      }).start();
      this.featuredDetails.fadeOutDown();

      await this.setState({
        opened: false,
        scrollEnabled: false,
      });

      await this.setState({
        opacity: 0,
        backgroundColor: 'rgba(0, 0, 0, 0)',
      });
      this.setState({
        opened: false,
        height: this.props.height,
        width: this.props.width,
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

  registerFeaturedRef(ref) {
    this.featuredDetails = ref;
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
            <ReleasesListItem
              item={this.props.item}
              width={this.state.width}
              isDisabled
              highResImageIsLoaded={this.state.highResImageIsLoaded}
              backgroundColor={this.state.backgroundColor}
              height={this.state.height}
            >
              <LinearGradient
                colors={[
                  'rgba(0, 0, 0, 0.2)',
                  'rgba(0, 0, 0, 0.3)',
                  'rgba(0, 0, 0, 1)',
                ]}
                style={[styles.linearGradient]}
              >
                <ProductViewHeader
                  isDark={false}
                  onPress={this.animateLightboxToClose}
                  centerImage={renderDateInHeader(this.props.item.release_date)}
                  animatableOpacity={this.state.featuredHeaderOpacity}
                >
                  <ShareButton
                    productName={this.props.item.title}
                    customContainerStyle={{
                      marginLeft: Scaled.screen.width / 7,
                    }}
                  />
                </ProductViewHeader>
                <View style={styles.separator} />
                <Animatable.View
                  style={[
                    styles.footerDetails,
                    { opacity: this.state.animatableOpacity },
                  ]}
                  ref={this.registerFeaturedRef}
                >
                  <ReleaseDetails item={this.props.item} />
                </Animatable.View>
              </LinearGradient>
            </ReleasesListItem>
          </ScrollView>
        </View>
      </View>
    );
  }
}

ReleasesDetailsLightBox.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    release_date: PropTypes.string.isRequired,
  }).isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
  componentId: PropTypes.string.isRequired,
};

export default ReleasesDetailsLightBox;
