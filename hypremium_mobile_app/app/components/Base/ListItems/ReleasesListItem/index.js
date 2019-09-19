import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'react-native-navigation';
import ReleasesListItemView from './Views';
import { Scaled } from '../../../../themes';
import Routes from '../../../../navigation/NavigationRouter/RouteActions/Routes';
import { Animated } from 'react-native';
import { safeImage } from '../../../../lib/utils/ImageUtils';

const CARD_WIDTH = Scaled.screen.width * 0.77;
const CARD_HEIGHT = Scaled.screen.width * 0.5;
const X_OFFSET = Scaled.screen.width * 0.2;

class ReleasesListItem extends PureComponent {
  constructor(props) {
    super(props);
    this.lightBoxProps = props;
    this.scale = new Animated.Value(1);
    this.handleOnPress = this.handleOnPress.bind(this);
    this.registerReleaseItemRef = this.registerReleaseItemRef.bind(this);
    this.onPressIn = this.onPressIn.bind(this);
    this.onPressOut = this.onPressOut.bind(this);
  }

  transitionAnimation(index) {
    if (this.props.isDisabled) return;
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

  handleOnPress() {
    if (this.props.isDisabled) return;
    this.releaseListItem.refs[`ReleaseList${this.props.item.id}`]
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
            name: Routes.ReleasesDetailsLightBox,
            passProps,
          },
        });
      });
  }

  onPressOut() {
    if (this.props.isDisabled) return;
    Animated.spring(this.scale, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();
  }

  onPressIn() {
    if (this.props.isDisabled) return;
    Animated.spring(this.scale, {
      toValue: 0.9,
      duration: 100,
      useNativeDriver: true,
    }).start();
    if (!this.releaseListItem) return;
    this.releaseListItem.refs[`ReleaseList${this.props.item.id}`]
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

  registerReleaseItemRef(ref) {
    this.releaseListItem = ref;
  }

  renderPhoto(item) {
    if (this.props.highResImageIsLoaded) {
      return safeImage(item.images);
    }
    return safeImage(item.images_iphone);
  }

  render() {
    return (
      <ReleasesListItemView
        item={this.props.item}
        height={this.props.height}
        backgroundColor={this.props.backgroundColor}
        width={this.props.width}
        photo={this.renderPhoto(this.props.item)}
        onPress={this.handleOnPress}
        onPressOut={this.onPressOut}
        onPressIn={this.onPressIn}
        ref={this.registerReleaseItemRef}
        scale={this.scale}
        transitionAnimation={this.transitionAnimation(this.props.index)}
      >
        {this.props.children}
      </ReleasesListItemView>
    );
  }
}

ReleasesListItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    images_iphone: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
  height: PropTypes.number,
  width: PropTypes.number,
  children: PropTypes.node,
  backgroundColor: PropTypes.string,
  isDisabled: PropTypes.bool,
  highResImageIsLoaded: PropTypes.bool,
  index: PropTypes.number,
  animatedValue: PropTypes.shape({
    value: PropTypes.number,
    interpolate: PropTypes.func,
  }),
};

ReleasesListItem.defaultProps = {
  height: CARD_HEIGHT,
  width: CARD_WIDTH,
  children: null,
  backgroundColor: 'rgba(0, 0, 0, 0)',
  isDisabled: false,
  highResImageIsLoaded: false,
  animatedValue: {},
  index: 0,
};

export default ReleasesListItem;
