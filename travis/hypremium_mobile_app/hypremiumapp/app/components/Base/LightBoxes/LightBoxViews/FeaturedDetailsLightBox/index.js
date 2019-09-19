import React, { Component } from 'react';
import { LayoutAnimation, Text, ScrollView, View } from 'react-native';
import PropTypes from 'prop-types';
import { Actions as NavigationActions } from 'react-native-router-flux';
import { connect } from 'react-redux';
import * as Animatable from 'react-native-animatable';
import { Scaled } from '../../../../../themes';
import {
  fastSpringAnimation,
  springAnimation,
} from '../../../../../lib/utils/AnimationUtils';
import styles from '../ProductDetailsLightBox/styles';
import FeaturedListItem from '../../../ListItems/FeaturedListItem';
import ProductViewHeader from '../ProductDetailsLightBox/ProductDetails/TopToolBar/ProductViewHeader';
import ShareButton from '../../../../../components/Base/Buttons/ShareButton';
import ImageCarousal from '../../../Lists/ImageCarousal';
import FeaturedContent from './Views/FeaturedContent';
import { indexProductsByIds } from '../../../../../redux/Inventory/Products/actions';

const SCREEN_WIDTH = Scaled.screen.width;
const SCREEN_HEIGHT = Scaled.screen.height;
const ANIMATED_TRANSITION_ANIMATION = 300;
const RESET_VIEW_ANIMATION = 250;
const POP_AFTER_CLOSE_ANIMATION = 250;

const renderLogo = () => <Text style={styles.hypremiumLabel}>Hypremium</Text>;

class FeaturedDetailsLightBox extends Component {
  constructor(props) {
    super(props);
    this.state = {
      opacity: 1,
      width: this.props.width,
      height: this.props.height,
      position: { x: this.props.x, y: this.props.y },
      animatableOpacity: 0,
      backgroundOpacity: 0,
      opened: false,
      products: [],
    };
    this.animateLightboxToClose = this.animateLightboxToClose.bind(this);
  }
  async componentDidMount() {
    this.animateToFullView();
    const { dispatch, item } = this.props;
    const ids = item.item.product_ids.join('+');
    try {
      const data = await dispatch(indexProductsByIds(ids));
      this.setState({ products: data });
    } catch (err) {
      console.log(err);
    }
  }

  componentWillUpdate() {
    if (this.state.opened) {
      LayoutAnimation.configureNext(springAnimation);
    } else {
      LayoutAnimation.configureNext(fastSpringAnimation);
    }
  }

  animateToFullView() {
    setTimeout(() => {
      this.setState({
        opened: true,
        height: SCREEN_HEIGHT,
        width: SCREEN_WIDTH,
        position: { x: 0, y: 0 },
        opacity: 0.2,
        backgroundOpacity: 1,
      });

      setTimeout(() => {
        if (!this.featuredHeader) return;
        this.featuredHeader.fadeInDown();
        this.imageCarousal.fadeInLeft();
        this.featuredDetails.fadeInUp();
      }, RESET_VIEW_ANIMATION);
    }, ANIMATED_TRANSITION_ANIMATION);
  }

  async animateLightboxToClose() {
    if (this.state.opened) {
      this.featuredHeader.fadeOutUp();
      this.imageCarousal.fadeOutRight();
      this.featuredDetails.fadeOutUp();

      setTimeout(() => {
        this.setState({
          opacity: 1,
          height: this.props.height,
          backgroundOpacity: 0,
          width: this.props.width,
          position: { x: this.props.x, y: this.props.y },
        });

        setTimeout(NavigationActions.pop, POP_AFTER_CLOSE_ANIMATION);
      }, RESET_VIEW_ANIMATION);
    }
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
          <ScrollView scrollEnabled={false} scrollEventThrottle={16}>
            <View style={{ flex: 1 }}>
              <View style={{ flex: 2 }}>
                <ProductViewHeader
                  onPress={this.animateLightboxToClose}
                  centerImage={renderLogo()}
                  animatableOpacity={this.state.animatableOpacity}
                  registerRef={ref => {
                    this.featuredHeader = ref;
                  }}
                >
                  <ShareButton
                    isDark
                    productName={this.props.item.item.title}
                  />
                </ProductViewHeader>
                <Animatable.View
                  style={[
                    {
                      opacity: this.state.animatableOpacity,
                    },
                    styles.imageCarousalContainer,
                  ]}
                  ref={ref => {
                    this.imageCarousal = ref;
                  }}
                >
                  <ImageCarousal data={this.props.item.item.images} />
                </Animatable.View>
              </View>
              <View style={{ flex: 8 }}>
                <Animatable.View
                  style={{
                    flex: 1,
                    alignSelf: 'center',
                    opacity: this.state.animatableOpacity,
                  }}
                  ref={ref => {
                    this.featuredDetails = ref;
                  }}
                >
                  <FeaturedContent
                    products={this.state.products}
                    content={this.props.item.item}
                  />
                </Animatable.View>
              </View>
            </View>
          </ScrollView>
          <View
            style={[
              styles.imageContainer,
              {
                opacity: this.state.opacity,
              },
            ]}
          >
            <FeaturedListItem
              item={this.props.item}
              width={this.state.width}
              height={this.state.height}
            />
          </View>
        </View>
      </View>
    );
  }
}

FeaturedDetailsLightBox.propTypes = {
  item: PropTypes.shape({
    item: PropTypes.shape({
      id: PropTypes.number.isRequired,
      images: PropTypes.arrayOf(PropTypes.string),
      title: PropTypes.string.isRequired,
      product_ids: PropTypes.arrayOf(PropTypes.number),
    }).isRequired,
  }).isRequired,
  width: PropTypes.number.isRequired,
  height: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  x: PropTypes.number.isRequired,
};

const mapDispatchToProps = dispatch => ({
  dispatch,
});

export default connect(
  null,
  mapDispatchToProps,
)(FeaturedDetailsLightBox);
