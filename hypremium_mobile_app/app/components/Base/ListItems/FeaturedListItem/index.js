import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Animated } from 'react-native';
import { Navigation } from 'react-native-navigation';
import { Scaled } from '../../../../themes';
import FeaturedListItemView from './Views';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const X_OFFSET = Scaled.screen.width * 0.2;

class FeaturedListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.lightBoxProps = props;
    this.scale = new Animated.Value(1);
    this.handleOnPress = this.handleOnPress.bind(this);
    this.registerFeaturedListRef = this.registerFeaturedListRef.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressOut = this.onPressOut.bind(this);
  }

  onPressOut() {
    Animated.spring(this.scale, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }

  onPressIn() {
    Animated.spring(this.scale, {
      toValue: 0.9,
      duration: 100,
      useNativeDriver: true,
    }).start();
    if (!this.featuredListItem) return;
    this.featuredListItem.refs[`FeaturedList${this.props.item.id}`]
      .getNode()
      .measure((fx, fy, width, height, px, py) => {
        this.lightBoxProps = {
          x: px,
          y: py,
          height,
          width,
        };
      });
  }

  transitionAnimation(index) {
    if (this.props.isDisabled) return {};

    const firstTranslateX = index === 0 ? 0 : -X_OFFSET;
    const firstScale = index === 0 ? 1 : 0.9;

    return {
      transform: [
        {
          translateX: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstTranslateX, 0, X_OFFSET],
            extrapolate: 'clamp',
          }),
        },
        {
          scale: this.props.animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [firstScale, 1, 0.9],
            extrapolate: 'clamp',
          }),
        },
      ],
    };
  }

  async handleOnPress() {
    if (this.props.isDisabled) return;
    this.featuredListItem.refs[`FeaturedList${this.props.item.id}`]
      .getNode()
      .measure((fx, fy, width, height, px, py) => {
        if (!this.lightBoxProps.x) {
          this.lightBoxProps = {
            x: px,
            y: py,
            height,
            width,
          };
        }

        Navigation.setDefaultOptions({
          topBar: {
            visible: false,
          },
          layout: {
            backgroundColor: 'transparent',
          },
        });
        const passProps = {
          item: this.props.item,
          x: this.lightBoxProps.x,
          y: this.lightBoxProps.y,
          height: this.lightBoxProps.height,
          width: this.lightBoxProps.width,
        };
        Navigation.showOverlay({
          component: {
            name: Routes.FeaturedDetailsLightBox,
            passProps,
          },
        });
      });
  }

  registerFeaturedListRef(ref) {
    this.featuredListItem = ref;
  }

  renderPhoto(item) {
    if (this.props.highResImageIsLoaded) {
      return item.background_image_original;
    }
    return item.background_image_iphone;
  }

  render() {
    return (
      <FeaturedListItemView
        ref={this.registerFeaturedListRef}
        item={this.props.item}
        backgroundImage={this.renderPhoto(this.props.item)}
        onPress={this.handleOnPress}
        height={this.props.height}
        width={this.props.width}
        isDisabled={this.props.isDisabled}
        onPressOut={this.onPressOut}
        onPressIn={this.onPressIn}
        scale={this.scale}
        transitionAnimation={this.transitionAnimation(this.props.index)}
      />
    );
  }
}

FeaturedListItem.propTypes = {
  item: PropTypes.shape({
    background_image: PropTypes.string,
    id: PropTypes.number,
    background_iphone: PropTypes.arrayOf(PropTypes.string),
    background_thumb: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
  isDisabled: PropTypes.bool,
  highResImageIsLoaded: PropTypes.bool,
  animatedValue: PropTypes.shape({
    value: PropTypes.number,
    interpolate: PropTypes.func,
  }),
  index: PropTypes.number,
};

FeaturedListItem.defaultProps = {
  item: PropTypes.shape({
    background_image: '',
    id: '',
    background_iphone: '',
    background_thumb: '',
  }).isRequired,
  height: CARD_HEIGHT,
  width: CARD_WIDTH,
  isDisabled: false,
  index: 0,
  animatedValue: {},
  highResImageIsLoaded: false,
};

export default FeaturedListItem;
